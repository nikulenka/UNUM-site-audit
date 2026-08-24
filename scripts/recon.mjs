/**
 * Разведка страницы браузером: структура DOM, интерактивные элементы, сетевые
 * запросы за данными. Нужна затем, чтобы селекторы и эндпоинты в тестах брались
 * из живой разметки, а не выдумывались.
 *
 * Запуск: node scripts/recon.mjs /en/tools/converter
 * Выход:  <REPORTS>/recon/<slug>.json + .html
 */
import './lib/env.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { BASE, REPORTS } from './lib/env.mjs';
import { chromeHostRules } from './lib/pin.mjs';

const target = process.argv[2] || '/en';
const slug = target.replace(/[^\w]+/g, '_').replace(/^_|_$/g, '') || 'root';

const main = async () => {
  mkdirSync(`${REPORTS}/recon`, { recursive: true });
  const rules = await chromeHostRules();
  const browser = await chromium.launch({ args: [`--host-resolver-rules=${rules}`] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const requests = [];
  const consoleErrors = [];
  page.on('response', async (r) => {
    const url = r.url();
    const ct = r.headers()['content-type'] || '';
    if (/json/i.test(ct) && !/_next\/static/.test(url)) {
      let sample = null;
      try { sample = JSON.stringify(await r.json()).slice(0, 600); } catch { /* не JSON или уже закрыт */ }
      requests.push({ url, status: r.status(), contentType: ct, sample });
    }
  });
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 300)); });
  page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${String(e.message).slice(0, 300)}`));

  console.log(`[recon] ${BASE}${target}`);
  await page.goto(BASE + target, { waitUntil: 'networkidle', timeout: 60000 }).catch((e) => console.log('[recon] goto:', e.message));
  await page.waitForTimeout(2500);

  const dom = await page.evaluate(() => {
    const q = (sel) => [...document.querySelectorAll(sel)];
    const describe = (el) => ({
      tag: el.tagName.toLowerCase(),
      id: el.id || undefined,
      cls: (el.className && typeof el.className === 'string') ? el.className.slice(0, 120) : undefined,
      testid: el.getAttribute('data-testid') || undefined,
      role: el.getAttribute('role') || undefined,
      name: el.getAttribute('name') || undefined,
      type: el.getAttribute('type') || undefined,
      placeholder: el.getAttribute('placeholder') || undefined,
      ariaLabel: el.getAttribute('aria-label') || undefined,
      text: (el.textContent || '').trim().slice(0, 60) || undefined,
      value: 'value' in el ? String(el.value).slice(0, 40) : undefined,
      href: el.getAttribute('href') || undefined,
    });
    return {
      title: document.title,
      lang: document.documentElement.lang,
      h1: q('h1').map((e) => e.textContent.trim()).slice(0, 5),
      inputs: q('input, textarea').map(describe),
      selects: q('select').map(describe),
      buttons: q('button, [role="button"]').map(describe).slice(0, 60),
      links: [...new Set(q('a[href^="/"]').map((e) => e.getAttribute('href')))].slice(0, 80),
      testids: [...new Set(q('[data-testid]').map((e) => e.getAttribute('data-testid')))],
      tables: q('table').length,
      ariaLive: q('[aria-live]').length,
    };
  });

  const html = await page.content();
  writeFileSync(`${REPORTS}/recon/${slug}.html`, html);
  writeFileSync(`${REPORTS}/recon/${slug}.json`, JSON.stringify({ target, dom, requests, consoleErrors }, null, 2));

  console.log(`[recon] inputs=${dom.inputs.length} selects=${dom.selects.length} buttons=${dom.buttons.length} testids=${dom.testids.length}`);
  console.log(`[recon] json-запросов: ${requests.length}, ошибок в консоли: ${consoleErrors.length}`);
  for (const r of requests.slice(0, 15)) console.log(`  ${r.status} ${r.url.slice(0, 130)}`);
  console.log(`[recon] → ${REPORTS}/recon/${slug}.json`);

  await browser.close();
};

main().catch((e) => { console.error(e); process.exit(1); });
