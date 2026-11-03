import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { collect, parseNumber, relError, attach } from './helpers';
import { REPORTS } from '../../../scripts/lib/env.mjs';

/**
 * Корректность крипто-конвертера.
 *
 * Эталон не берётся с экрана. Курсы перехватываются из ответа API в момент
 * прогона, эталон считает oracle/oracle.py на Decimal — другой реализацией,
 * чем фронт. Сравнение по относительной погрешности.
 *
 * Селекторы сняты разведкой (scripts/recon.mjs), не выдуманы:
 *   #crypto-from / #crypto-to      — поля суммы
 *   .CurrencySelect-trigger        — выбор валюты (две штуки: слева и справа)
 *   .CryptoConverter-swap          — кнопка «поменять местами»
 */
const PAGE = '/en/tools/converter';
const RATES_API = /api\.theunum\.io\/api\/v1\/market\/crypto\/top/;
const RATES_FILE = `${REPORTS}/captured-rates.json`;

type Rates = Record<string, number>;

/**
 * Открыть конвертер и перехватить курсы из сетевого ответа.
 *
 * Курсы приходят двумя путями (разведка 2026-11-03): начальный снимок —
 * HTTP `market/crypto/top`, дальше обновления по socket.io (`/market/realtime`,
 * событие `crypto.quotes.updated`, элементы с `id` и `priceUsd`). UI пересчитывает
 * результат на каждом обновлении, поэтому перехват обязан слушать оба канала:
 * иначе на медленном прогоне эталон считается по устаревшему курсу и расходится
 * с экраном на величину рыночного тика — это не ошибка расчёта.
 */
async function openAndCapture(page: import('@playwright/test').Page) {
  const rates: Rates = {};
  const idToSymbol: Record<string, string> = {};
  let source = '';
  let wsUpdates = 0;

  page.on('response', async (r) => {
    if (!RATES_API.test(r.url())) return;
    source = r.url();
    try {
      const body = await r.json();
      for (const it of body.items || []) {
        if (it.symbol && typeof it.priceUsd === 'number' && it.priceUsd > 0) {
          const sym = String(it.symbol).toUpperCase();
          rates[sym] = it.priceUsd;
          if (it.id) idToSymbol[String(it.id)] = sym;
        }
      }
    } catch { /* не JSON — значит не тот ответ */ }
  });

  page.on('websocket', (ws) => {
    ws.on('framereceived', (f) => {
      const m = String(f.payload).match(/^42[^[]*(\[[\s\S]*\])$/);
      if (!m) return;
      try {
        const [event, data] = JSON.parse(m[1]);
        if (event !== 'crypto.quotes.updated') return;
        for (const it of data?.items || []) {
          const sym = String(it.symbol || idToSymbol[it.id] || '').toUpperCase();
          if (sym && typeof it.priceUsd === 'number' && it.priceUsd > 0) rates[sym] = it.priceUsd;
        }
        wsUpdates++;
      } catch { /* не наш кадр */ }
    });
  });

  await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
  await page.waitForResponse(RATES_API, { timeout: 30000 }).catch(() => { /* проверим ниже */ });
  await page.waitForLoadState('networkidle').catch(() => {});
  return { rates, source, wsUpdates: () => wsUpdates };
}

const oracle = (amount: string, from: string, to: string, ratesPath = RATES_FILE) => {
  const out = execFileSync('python3', ['oracle/oracle.py', '--amount', amount, '--from', from, '--to', to, '--json'], {
    encoding: 'utf8',
    env: { ...process.env, RATES_PATH: ratesPath },
  });
  return Number(JSON.parse(out).result);
};

test('разведка: снять курсы из ответа API', async ({ page }, testInfo) => {
  const { rates, source } = await openAndCapture(page);

  expect(Object.keys(rates).length, 'конвертер обязан получить курсы по сети').toBeGreaterThan(5);
  mkdirSync(REPORTS, { recursive: true });
  writeFileSync(RATES_FILE, JSON.stringify({
    capturedAt: new Date().toISOString(), source, rates,
  }, null, 2));
  await attach(testInfo, 'rates', { source, count: Object.keys(rates).length });
});

test('конвертер считает так же, как независимый эталон', async ({ page }, testInfo) => {
  const c = collect(page);
  const { rates, wsUpdates } = await openAndCapture(page);
  test.skip(Object.keys(rates).length === 0, 'курсы не перехвачены — нечего сверять');

  const triggers = page.locator('.CurrencySelect-trigger');
  await expect(triggers.first()).toBeVisible();
  const from = (await triggers.nth(0).innerText()).trim().toUpperCase();
  const to = (await triggers.nth(1).innerText()).trim().toUpperCase();
  test.skip(!rates[from] || !rates[to], `в ответе API нет курса для ${from} или ${to}`);

  if (!existsSync(RATES_FILE)) {
    writeFileSync(RATES_FILE, JSON.stringify({ capturedAt: new Date().toISOString(), source: 'inline', rates }, null, 2));
  }

  const amount = '2.5';
  const input = page.locator('#crypto-from');
  await input.fill(amount);
  await page.waitForTimeout(1200);

  const shown = parseNumber(await page.locator('#crypto-to').inputValue());
  expect(shown, 'поле результата обязано быть числом').not.toBeNull();

  // Эталон — по курсам этой же страницы на момент чтения результата (HTTP + WS),
  // а не по файлу, который записал другой тест в другом окне браузера.
  const snapshot = testInfo.outputPath('rates-at-read.json');
  writeFileSync(snapshot, JSON.stringify({ capturedAt: new Date().toISOString(), source: 'session', rates: { ...rates } }, null, 2));
  const expected = oracle(amount, from, to, snapshot);
  const err = relError(shown!, expected);
  await attach(testInfo, 'сравнение', { amount, from, to, shown, expected, relError: err, wsUpdates: wsUpdates() });

  // Порог с запасом на округление в UI: конвертер показывает ограниченное число знаков.
  expect(err, `${amount} ${from} → ${to}: на экране ${shown}, эталон ${expected}`).toBeLessThan(1e-4);
  expect(c.errors, 'ошибки консоли на конвертере').toEqual([]);
});

test('инварианты конвертера: identity, линейность, swap', async ({ page }) => {
  const { rates } = await openAndCapture(page);
  test.skip(Object.keys(rates).length === 0, 'курсы не перехвачены');

  const triggers = page.locator('.CurrencySelect-trigger');
  const from = (await triggers.nth(0).innerText()).trim().toUpperCase();
  const to = (await triggers.nth(1).innerText()).trim().toUpperCase();
  test.skip(!rates[from] || !rates[to], `нет курса для ${from} или ${to}`);

  const input = page.locator('#crypto-from');
  const output = page.locator('#crypto-to');

  const read = async (amount: string) => {
    await input.fill(amount);
    await page.waitForTimeout(1000);
    return parseNumber(await output.inputValue());
  };

  const one = await read('1');
  const ten = await read('10');
  expect(one, 'результат для 1').not.toBeNull();
  expect(ten, 'результат для 10').not.toBeNull();
  expect(relError(ten!, one! * 10), 'линейность: 10× суммы = 10× результата').toBeLessThan(1e-3);

  const zero = await read('0');
  expect(zero === 0 || zero === null, `0 ${from} должно давать 0, а не ${zero}`).toBeTruthy();

  // swap меняет направление и сохраняет равенство: то, что было слева, оказывается справа.
  await input.fill('1');
  await page.waitForTimeout(800);
  const leftBefore = parseNumber(await input.inputValue());
  const rightBefore = parseNumber(await output.inputValue());

  await page.locator('.CryptoConverter-swap').click();
  await page.waitForTimeout(1200);

  expect((await triggers.nth(0).innerText()).trim().toUpperCase(), 'после swap валюты обязаны поменяться местами').toBe(to);
  expect((await triggers.nth(1).innerText()).trim().toUpperCase()).toBe(from);

  const leftAfter = parseNumber(await input.inputValue());
  const rightAfter = parseNumber(await output.inputValue());
  expect(leftAfter, 'после swap слева должно оказаться прежнее правое значение').not.toBeNull();
  expect(relError(leftAfter!, rightBefore!), `swap: слева было ${leftBefore}, справа ${rightBefore}; после swap слева ${leftAfter}`).toBeLessThan(1e-3);
  expect(relError(rightAfter!, leftBefore!), `после swap справа ожидалось ${leftBefore}, получено ${rightAfter}`).toBeLessThan(1e-3);
});

test('конвертер не принимает мусор во вводе', async ({ page }) => {
  const { rates } = await openAndCapture(page);
  const triggers = page.locator('.CurrencySelect-trigger');
  const from = (await triggers.nth(0).innerText()).trim().toUpperCase();
  const to = (await triggers.nth(1).innerText()).trim().toUpperCase();
  const input = page.locator('#crypto-from');
  const output = page.locator('#crypto-to');

  await input.fill('abc');
  await page.waitForTimeout(800);
  expect(await output.inputValue(), 'на буквенный ввод не должно появляться NaN или Infinity').not.toMatch(/NaN|Infinity/i);

  // Ключевая проверка: что бы поле ни приняло, результат обязан соответствовать
  // принятому значению, а не остаться от прошлого ввода.
  for (const garbage of ['-5', '1e9', '0.0000000001', '999999999999']) {
    await input.fill(garbage);
    await page.waitForTimeout(900);
    const accepted = parseNumber(await input.inputValue());
    const shown = parseNumber(await output.inputValue());
    if (accepted === null || shown === null) continue;
    test.skip(!rates[from] || !rates[to], `нет курса для ${from}/${to}`);
    const expectedValue = (accepted * rates[from]) / rates[to];
    expect(
      relError(shown, expectedValue),
      `ввод «${garbage}» поле приняло как ${accepted}, показало ${shown}, а по курсу должно быть ${expectedValue}`,
    ).toBeLessThan(1e-3);
  }
});
