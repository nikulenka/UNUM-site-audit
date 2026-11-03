import { test, expect } from '@playwright/test';
import { collect, parseNumber } from './helpers';

/** Котировки и графики: данные реально приходят, а не остаются заглушкой. */
const SECTIONS = ['crypto', 'stocks', 'indices', 'currencies'];

for (const s of SECTIONS) {
  test(`котировки: /en/quotes/${s} показывает данные`, async ({ page }) => {
    const c = collect(page);
    const res = await page.goto(`/en/quotes/${s}`, { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBeLessThan(400);

    await page.waitForLoadState('networkidle').catch(() => {});

    const body = await page.locator('body').innerText();
    expect(body, 'страница котировок не должна показывать ошибку загрузки')
      .not.toMatch(/Failed to load|Не удалось загрузить|No quotes right now/i);

    // хотя бы одно осмысленное число на экране
    const numbers = (body.match(/\d[\d\s.,]*\d/g) || []).map(parseNumber).filter((n) => n !== null && n! > 0);
    expect(numbers.length, `на /en/quotes/${s} не нашлось ни одного числового значения`).toBeGreaterThan(3);

    expect(c.errors, `ошибки консоли на /en/quotes/${s}`).toEqual([]);
  });

  test(`графики: /en/charts/${s} открывается и рисует`, async ({ page }) => {
    const res = await page.goto(`/en/charts/${s}`, { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBeLessThan(400);
    await page.waitForLoadState('networkidle').catch(() => {});

    // График — виджет TradingView во iframe (разведка 2026-11-03: canvas в самом документе нет).
    // Раньше здесь был `canvas, svg`, и проверка проходила за счёт SVG-логотипа в шапке,
    // а на мобильном падала, потому что первым попадался скрытый десктопный логотип.
    const chart = page.locator('canvas, iframe[src*="tradingview"]').filter({ visible: true }).first();
    await expect(chart, `на /en/charts/${s} должен появиться график`).toBeVisible({ timeout: 30000 });
  });
}

test('экономический календарь отдаёт события', async ({ page }) => {
  const c = collect(page);
  const res = await page.goto('/en/tools/economic-calendar', { waitUntil: 'domcontentloaded' });
  expect(res?.status()).toBeLessThan(400);
  await page.waitForLoadState('networkidle').catch(() => {});

  const body = await page.locator('body').innerText();
  expect(body).not.toMatch(/Failed to load|Не удалось загрузить/i);
  expect(body.length, 'календарь не должен быть пустым').toBeGreaterThan(500);
  expect(c.errors).toEqual([]);
});
