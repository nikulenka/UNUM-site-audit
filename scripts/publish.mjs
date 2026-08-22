/**
 * Сборка docs/ — версии отчёта для GitHub Pages.
 *
 * reports/ намеренно не в git: там 150+ МБ трейсов и видео Playwright. В docs/
 * кладётся только то, что имеет смысл публиковать, и index.html копируется рядом,
 * чтобы его относительные ссылки резолвились на Pages так же, как с диска.
 *
 * Pages настраивается один раз: Settings → Pages → Source: Deploy from a branch,
 * Branch: main, Folder: /docs.
 */
import './lib/env.mjs';
import { existsSync, mkdirSync, rmSync, cpSync, copyFileSync, writeFileSync, statSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const OUT = 'docs';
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
  mkdirSync(`${OUT}/reports`, { recursive: true });

  // Jekyll на Pages молча выкидывает файлы и папки, начинающиеся с _ и точки.
  writeFileSync(`${OUT}/.nojekyll`, '');

  const copied = [];
  const skipped = [];

  for (const f of ['dns.json', 'crawl.json', 'seo.json', 'captured-rates.json', 'audit.xlsx', 'playwright-results.json']) {
    if (existsSync(`reports/${f}`)) {
      copyFileSync(`reports/${f}`, `${OUT}/reports/${f}`);
      copied.push([f, statSync(`reports/${f}`).size]);
    }
  }

  if (existsSync('reports/lighthouse')) {
    cpSync('reports/lighthouse', `${OUT}/reports/lighthouse`, { recursive: true });
    copied.push(['lighthouse/', dirSize('reports/lighthouse')]);
  }

  // Отчёт Playwright публикуется только целиком и только если он лёгкий.
  //
  // Выкинуть из него трейсы и видео нельзя: их страницы на них ссылаются, и на
  // Pages клик по вложению даст ровно тот 404, ради которого всё это и делается.
  // Поэтому либо отчёт без тяжёлых вложений (npm run test:e2e:light), либо не едет.
  // Публикуем лёгкий отчёт, если он есть: полный содержит трейсы и видео, и выкинуть
  // их нельзя — его собственные страницы на них ссылаются, клик дал бы 404.
  const pwSource = existsSync('reports/playwright-light') ? 'reports/playwright-light'
    : existsSync('reports/playwright') ? 'reports/playwright' : null;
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
      cpSync(pwSource, `${OUT}/reports/playwright`, { recursive: true });
      copied.push([`playwright/ (из ${pwSource.split('/').pop()})`, size]);
    }
  }

  // Страница генерируется уже внутри docs/: набор плашек должен соответствовать
  // тому, что сюда реально скопировано, а не тому, что лежит локально.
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
  console.log('[publish] Settings → Pages → Deploy from a branch → main → /docs');
};

main();
