#!/usr/bin/env node
/**
 * Точка входа: полный аудит произвольного сайта.
 *
 * Запуск: npm run audit -- example.com
 *         npm run audit -- example.com --skip-e2e
 *
 * Пишет весь набор отчётов в reports/<slug>/ (slug — хост без www, точки и
 * прочее небуквенно-цифровое — в дефис), самодостаточной папкой с index.html
 * внутри. Дальше npm run publish опубликует то же самое в docs/<slug>/.
 *
 * Playwright: универсальный smoke+a11y (tests/generic/) прогоняется всегда —
 * он сам берёт список страниц из свежего crawl.json и не завязан на структуру
 * конкретного сайта. Плюс — глубинный набор из tests/sites/<slug>/, если он
 * для этого сайта есть (сейчас только tests/sites/theunum-io/: конвертер,
 * i18n, котировки — эти проверки написаны под конкретные роуты и селекторы
 * UNUM и не переносятся на произвольный сайт автоматически).
 */
import { existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { slugify } from './lib/env.mjs';

const arg = process.argv[2];
if (!arg || arg.startsWith('--')) {
  console.error('Использование: npm run audit -- <домен или URL>\nПример: npm run audit -- example.com');
  process.exit(1);
}

const url = /^https?:\/\//.test(arg) ? arg : `https://${arg}`;
const host = new URL(url).hostname;
const slug = slugify(host);
const REPORTS = `reports/${slug}`;
mkdirSync(REPORTS, { recursive: true });

const skipE2e = process.argv.includes('--skip-e2e');
const env = { ...process.env, BASE_URL: url, SITE_SLUG: slug, REPORTS_DIR: REPORTS };

function run(cmd, args) {
  console.log(`\n[audit] $ ${cmd} ${args.join(' ')}`);
  execFileSync(cmd, args, { stdio: 'inherit', env });
}

console.log(`[audit] ${url} → ${REPORTS}/`);

run('node', ['scripts/dns_check.mjs']);
run('node', ['scripts/crawl.mjs']);
run('node', ['scripts/seo_snapshot.mjs']);

if (!skipE2e) {
  const specs = ['tests/generic'];
  const profile = `tests/sites/${slug}`;
  if (existsSync(profile)) {
    specs.push(profile);
    console.log(`[audit] найден профиль ${profile} — прогоняю вместе с универсальными тестами`);
  }
  try {
    run('npx', ['playwright', 'test', ...specs, '--project=chromium']);
  } catch {
    console.warn('[audit] часть e2e-тестов упала — это находки для отчёта, не сбой инструмента, продолжаю');
  }
} else {
  console.log('[audit] --skip-e2e: Playwright пропущен');
}

run('node', ['scripts/lighthouse.mjs']);
run('python3', ['scripts/report.py']);
run('node', ['scripts/index_html.mjs']);
run('node', ['scripts/site_picker.mjs', 'reports']);

console.log(`\n[audit] готово → ${REPORTS}/index.html`);
