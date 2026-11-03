/**
 * Lighthouse по ключевым URL: performance / accessibility / best-practices / SEO.
 *
 * Список URL не зашит: LH_URLS из окружения, иначе выборка из <REPORTS>/crawl.json —
 * по одной странице на каждую секцию локали по умолчанию, чтобы отчёт покрывал
 * разные шаблоны, а не восемь одинаковых новостей.
 *
 * Адрес пиннингуется на уровне браузера через --host-resolver-rules, иначе
 * прогон падает на расщеплённом DNS (см. scripts/dns_check.mjs).
 *
 * Выход: <REPORTS>/lighthouse/*.json|html + summary.json
 */
import './lib/env.mjs';
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { BASE, REPORTS } from './lib/env.mjs';
import { chromeHostRules, resolvePin } from './lib/pin.mjs';
import { findChrome } from './lib/chrome.mjs';

const MAX = Number(process.env.LH_MAX || 8);
// Профиль замера. До 2026-11-03 здесь стояли formFactor/screenEmulation десктопа,
// а троттлинг и UA оставались мобильными по умолчанию (RTT 150 мс, CPU ×4, Moto G
// Power) — гибрид, который подписывался как «desktop». Теперь либо честный mobile
// (дефолт Lighthouse, им же Google оценивает mobile-first), либо честный desktop
// (официальный desktop-config.js Lighthouse).
const FORM = (process.env.LH_FORM_FACTOR || 'mobile').toLowerCase() === 'desktop' ? 'desktop' : 'mobile';
const DEFAULT_LOCALE = (process.env.LOCALES || 'en').split(',')[0].trim();

function targets() {
  if (process.env.LH_URLS) return process.env.LH_URLS.split(',').map((s) => s.trim()).filter(Boolean);

  if (existsSync(`${REPORTS}/crawl.json`)) {
    const crawl = JSON.parse(readFileSync(`${REPORTS}/crawl.json`, 'utf8'));
    const ok = crawl.pages.filter((p) => p.status === 200 && /html/i.test(p.contentType || ''));
    const preferred = ok.filter((p) => p.locale === DEFAULT_LOCALE);
    const pool = preferred.length ? preferred : ok;

    // по одной странице на секцию — покрыть разные шаблоны
    const bySection = new Map();
    for (const p of pool) if (!bySection.has(p.section)) bySection.set(p.section, p.url);
    const picked = [...bySection.values()].slice(0, MAX);
    if (picked.length) return picked.map((u) => new URL(u).pathname + new URL(u).search);
  }
  console.warn(`[lh] нет ${REPORTS}/crawl.json и LH_URLS — беру только корень`);
  return ['/'];
}

const main = async () => {
  const URLS = targets();
  mkdirSync(`${REPORTS}/lighthouse`, { recursive: true });

  const chromePath = findChrome();
  if (!chromePath) {
    console.error('[lh] не найден Chromium. Поставить: npx playwright install chromium');
    process.exit(1);
  }
  const pin = await resolvePin();
  const rules = await chromeHostRules();
  console.log(`[lh] chrome=${chromePath}`);
  console.log(`[lh] pin=${pin.ip} страниц=${URLS.length} профиль=${FORM}`);

  const chrome = await launch({
    chromePath,
    chromeFlags: ['--headless=new', '--no-sandbox', `--host-resolver-rules=${rules}`],
  });
  const summary = [];

  for (const path_ of URLS) {
    const url = path_.startsWith('http') ? path_ : BASE + path_;
    process.stdout.write(`[lh] ${path_} ... `);
    try {
      const runnerResult = await lighthouse(url, {
        port: chrome.port,
        output: ['json', 'html'],
        logLevel: 'error',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      }, FORM === 'desktop' ? desktopConfig : undefined);
      const lhr = runnerResult.lhr;
      const slug = path_.replace(/[^\w]+/g, '_').replace(/^_|_$/g, '') || 'root';
      writeFileSync(`${REPORTS}/lighthouse/${slug}.json`, runnerResult.report[0]);
      writeFileSync(`${REPORTS}/lighthouse/${slug}.html`, runnerResult.report[1]);

      const s = (c) => Math.round((lhr.categories[c]?.score ?? 0) * 100);
      const row = {
        url: path_,
        formFactor: FORM,
        perf: s('performance'),
        a11y: s('accessibility'),
        bp: s('best-practices'),
        seo: s('seo'),
        LCP: lhr.audits['largest-contentful-paint']?.displayValue,
        CLS: lhr.audits['cumulative-layout-shift']?.displayValue,
        TBT: lhr.audits['total-blocking-time']?.displayValue,
      };
      summary.push(row);
      console.log(`perf ${row.perf} / a11y ${row.a11y} / seo ${row.seo}`);
    } catch (e) {
      console.log(`ОШИБКА: ${e.message}`);
      summary.push({ url: path_, error: String(e.message) });
    }
  }

  await chrome.kill();
  writeFileSync(`${REPORTS}/lighthouse/summary.json`, JSON.stringify(summary, null, 2));
  console.log(`[lh] → ${REPORTS}/lighthouse/summary.json`);
  console.table(summary);
};

main().catch((e) => { console.error(e); process.exit(1); });
