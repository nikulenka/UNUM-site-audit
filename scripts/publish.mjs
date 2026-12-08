/**
 * Сборка docs/<slug>/ — версии отчёта для GitHub Pages, для текущего сайта (SLUG).
 *
 * reports/ намеренно не в git: там 150+ МБ трейсов и видео Playwright. В docs/<slug>/
 * кладётся только то, что имеет смысл публиковать — те же имена файлов, что и в
 * reports/<slug>/, без лишней вложенной reports/-папки внутри. index.html
 * генерируется прямо там же, чтобы его относительные ссылки резолвились на Pages
 * так же, как с диска. После сборки одного сайта пересобирается docs/index.html —
 * список всех опубликованных сайтов.
 *
 * Pages настраивается один раз: Settings → Pages → Source: Deploy from a branch,
 * Branch: main, Folder: /docs.
 */
import './lib/env.mjs';
import { existsSync, mkdirSync, rmSync, cpSync, copyFileSync, writeFileSync, statSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { SLUG, REPORTS } from './lib/env.mjs';

const OUT = `docs/${SLUG}`;
// Трейсы и видео тянут отчёт Playwright до 150+ МБ — в публикацию они не едут.
const HEAVY = new Set(['.webm', '.zip']);
const PW_BUDGET_MB = Number(process.env.PUBLISH_PW_BUDGET_MB || 25);

const mb = (bytes) => bytes / 1048576;

function dirSize(dir, skipHeavy = false) {
  let total = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) total += dirSize(p, skipHeavy);
    else if (!(skipHeavy && HEAVY.has(path.extname(e.name)))) total += statSync(p).size;
  }
  return total;
}

const main = () => {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  // docs/.nojekyll — общий на все сайты, ставим и на верхнем уровне на всякий случай.
  writeFileSync('docs/.nojekyll', '');

  const copied = [];
  const skipped = [];

  for (const f of ['dns.json', 'crawl.json', 'seo.json', 'captured-rates.json', 'audit.xlsx', 'playwright-results.json', 'AUDIT.md', 'TASKS.md', 'comparison.html']) {
    if (existsSync(`${REPORTS}/${f}`)) {
      copyFileSync(`${REPORTS}/${f}`, `${OUT}/${f}`);
      copied.push([f, statSync(`${REPORTS}/${f}`).size]);
    }
  }

  if (existsSync(`${REPORTS}/lighthouse`)) {
    cpSync(`${REPORTS}/lighthouse`, `${OUT}/lighthouse`, { recursive: true });
    copied.push(['lighthouse/', dirSize(`${REPORTS}/lighthouse`)]);
  }

  // extra/ — сырые данные ручных проверок сверх тулкита (полный обход sitemap,
  // выборки страниц вне sitemap). AUDIT.md на них ссылается.
  if (existsSync(`${REPORTS}/extra`)) {
    cpSync(`${REPORTS}/extra`, `${OUT}/extra`, { recursive: true });
    copied.push(['extra/', dirSize(`${REPORTS}/extra`)]);
  }

  // sources/ — сторонние материалы, вошедшие в сводный аудит (например, документы
  // команды с данными Search Console). Копируются как есть; .md рендерятся в HTML ниже.
  if (existsSync(`${REPORTS}/sources`)) {
    cpSync(`${REPORTS}/sources`, `${OUT}/sources`, { recursive: true });
    copied.push(['sources/', dirSize(`${REPORTS}/sources`)]);
  }

  // claude-seo/ — отдельный SEO-аудит плагином claude-seo (FULL-AUDIT-REPORT.md,
  // ACTION-PLAN.md, findings/, audit-data.json, скриншоты). Полностраничные
  // скриншоты (*-full.png, по ~3 МБ) не публикуем — хватает снимков первого экрана.
  if (existsSync(`${REPORTS}/claude-seo`)) {
    cpSync(`${REPORTS}/claude-seo`, `${OUT}/claude-seo`, {
      recursive: true,
      filter: (src) => !/-full\.png$/.test(src),
    });
    copied.push(['claude-seo/', dirSize(`${OUT}/claude-seo`)]);
  }

  // Отчёт Playwright публикуется только целиком и только если он лёгкий.
  //
  // Выкинуть из него трейсы и видео нельзя: их страницы на них ссылаются, и на
  // Pages клик по вложению даст ровно тот 404, ради которого всё это и делается.
  // Поэтому либо отчёт без тяжёлых вложений (npm run test:e2e:light), либо не едет.
  // Публикуем лёгкий отчёт, если он есть: полный содержит трейсы и видео, и выкинуть
  // их нельзя — его собственные страницы на них ссылаются, клик дал бы 404.
  const pwSource = existsSync(`${REPORTS}/playwright-light`) ? `${REPORTS}/playwright-light`
    : existsSync(`${REPORTS}/playwright`) ? `${REPORTS}/playwright` : null;
  if (pwSource) {
    const heavyBytes = dirSize(pwSource) - dirSize(pwSource, true);
    const size = dirSize(pwSource);
    if (heavyBytes > 0) {
      skipped.push(['playwright/', heavyBytes,
        `в отчёте ${mb(heavyBytes).toFixed(0)} МБ трейсов и видео; выкинуть их нельзя — ` +
        'внутри отчёта останутся ссылки в никуда']);
    } else if (mb(size) > PW_BUDGET_MB) {
      skipped.push(['playwright/', size, `${mb(size).toFixed(0)} МБ при бюджете ${PW_BUDGET_MB} МБ`]);
    } else {
      cpSync(pwSource, `${OUT}/playwright`, { recursive: true });
      copied.push([`playwright/ (из ${pwSource.split('/').pop()})`, size]);
    }
  }

  // AUDIT.md на Pages отдаётся как текст — рендерим читаемую версию рядом.
  // Порядок важен: audit.html должен существовать до index_html.mjs, иначе
  // плашка со ссылкой на него не появится.
  if (existsSync(`${OUT}/AUDIT.md`)) {
    execFileSync('node', ['scripts/audit_html.mjs'], {
      env: { ...process.env, INDEX_BASE: OUT },
      stdio: 'inherit',
    });
    copied.push(['audit.html', statSync(`${OUT}/audit.html`).size]);
  }
  if (existsSync(`${OUT}/TASKS.md`)) {
    execFileSync('node', ['scripts/audit_html.mjs'], {
      env: { ...process.env, INDEX_BASE: OUT, AUDIT_MD: `${OUT}/TASKS.md`, AUDIT_HTML_OUT: 'tasks.html' },
      stdio: 'inherit',
    });
    copied.push(['tasks.html', statSync(`${OUT}/tasks.html`).size]);
  }

  if (existsSync(`${OUT}/sources`)) {
    for (const f of readdirSync(`${OUT}/sources`).filter((n) => n.endsWith('.md'))) {
      const out = `sources/${f.replace(/\.md$/, '.html')}`;
      execFileSync('node', ['scripts/audit_html.mjs'], {
        env: { ...process.env, INDEX_BASE: OUT, AUDIT_MD: `${OUT}/sources/${f}`, AUDIT_HTML_OUT: out },
        stdio: 'inherit',
      });
      copied.push([out, statSync(`${OUT}/${out}`).size]);
    }
  }

  for (const [src, out] of [['FULL-AUDIT-REPORT.md', 'report.html'], ['ACTION-PLAN.md', 'action-plan.html']]) {
    if (!existsSync(`${OUT}/claude-seo/${src}`)) continue;
    execFileSync('node', ['scripts/audit_html.mjs'], {
      env: { ...process.env, INDEX_BASE: OUT, AUDIT_MD: `${OUT}/claude-seo/${src}`, AUDIT_HTML_OUT: `claude-seo/${out}` },
      stdio: 'inherit',
    });
    copied.push([`claude-seo/${out}`, statSync(`${OUT}/claude-seo/${out}`).size]);
  }

  // Страница генерируется уже внутри docs/<slug>/: набор плашек должен
  // соответствовать тому, что сюда реально скопировано, а не тому, что лежит локально.
  execFileSync('node', ['scripts/index_html.mjs'], {
    env: { ...process.env, INDEX_BASE: OUT },
    stdio: 'inherit',
  });

  const total = dirSize(OUT);
  console.log(`[publish] → ${OUT}/  (${mb(total).toFixed(1)} МБ)`);
  for (const [name, size] of copied) console.log(`  + ${name.padEnd(34)} ${mb(size).toFixed(2)} МБ`);
  for (const [name, size, why] of skipped) console.log(`  − ${name.padEnd(34)} пропущено: ${why}`);
  if (skipped.length) {
    console.log('  Прогнать без тяжёлых вложений и опубликовать: npm run test:e2e:light && npm run publish');
  }

  // Пересобрать список сайтов на docs/index.html — с учётом только что опубликованного.
  execFileSync('node', ['scripts/site_picker.mjs', 'docs'], { stdio: 'inherit' });

  console.log('[publish] Settings → Pages → Deploy from a branch → main → /docs');
};

main();
