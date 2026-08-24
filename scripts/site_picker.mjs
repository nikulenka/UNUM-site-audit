/**
 * Корневой index.html — список сайтов, а не отчёт по одному из них.
 *
 * Каждый сайт живёт в своей самодостаточной папке (reports/<slug>/ локально,
 * docs/<slug>/ при публикации), и у каждой такой папки уже есть свой index.html
 * от scripts/index_html.mjs. Эта страница — просто вход: находит все такие
 * папки в ROOT и даёт по ним ссылки с именем сайта.
 *
 * Запуск: node scripts/site_picker.mjs reports
 *         node scripts/site_picker.mjs docs
 */
import { readdirSync, existsSync, readFileSync, writeFileSync, statSync, mkdirSync } from 'node:fs';

const ROOT = process.argv[2] || 'reports';
mkdirSync(ROOT, { recursive: true });

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const readJson = (p) => {
  if (!existsSync(p)) return null;
  try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; }
};

const entries = existsSync(ROOT) ? readdirSync(ROOT, { withFileTypes: true }) : [];
const sites = entries
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .filter((slug) => existsSync(`${ROOT}/${slug}/index.html`))
  .map((slug) => {
    const dns = readJson(`${ROOT}/${slug}/dns.json`);
    const crawl = readJson(`${ROOT}/${slug}/crawl.json`);
    const seo = readJson(`${ROOT}/${slug}/seo.json`);
    let host = slug;
    try { host = new URL(crawl?.base || dns?.hosts?.[0] || `https://${slug}`).hostname; } catch { /* оставляем slug */ }
    const generated = dns?.generatedAt || crawl?.generatedAt || statSync(`${ROOT}/${slug}/index.html`).mtime.toISOString();
    const p0 = (dns?.findings || []).filter((f) => f.priority === 'P0').length
      + (seo?.summary?.byPriority?.P0 || 0)
      + (crawl?.summary?.broken ? 1 : 0);
    return { slug, host, generated, pages: crawl?.summary?.crawled ?? null, p0 };
  })
  .sort((a, b) => b.generated.localeCompare(a.generated));

const html = `<title>Аудит сайтов</title>
<style>
  :root {
    --bg: #f7f7f8; --panel: #ffffff; --ink: #16181d; --muted: #5c6270; --line: #e3e5ea;
    --p0: #b42318; --p0bg: #fee4e2; --link: #1550c5;
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      --bg: #101216; --panel: #181b21; --ink: #e8eaee; --muted: #9aa1ae; --line: #2a2f38;
      --p0: #ff9c93; --p0bg: #4a1512; --link: #8ab4ff;
    }
  }
  :root[data-theme="dark"] {
    --bg: #101216; --panel: #181b21; --ink: #e8eaee; --muted: #9aa1ae; --line: #2a2f38;
    --p0: #ff9c93; --p0bg: #4a1512; --link: #8ab4ff;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--bg); color: var(--ink);
    font: 15px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .wrap { max-width: 900px; margin: 0 auto; padding: 40px 24px 80px; }
  h1 { font-size: 27px; margin: 0 0 6px; letter-spacing: -.02em; }
  .sub { color: var(--muted); margin: 0 0 28px; font-size: 14px; }
  .sub code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px;
              background: var(--panel); border: 1px solid var(--line); border-radius: 5px; padding: 1px 5px; }
  .links { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }
  .links a { display: block; background: var(--panel); border: 1px solid var(--line); border-radius: 10px;
             padding: 15px 18px; text-decoration: none; color: var(--ink); }
  .links a:hover { border-color: var(--link); }
  .links .t { font-weight: 620; font-size: 16px; }
  .links .d { color: var(--muted); font-size: 13px; margin-top: 4px; }
  .badge { display: inline-block; font-size: 12px; font-weight: 650; padding: 2px 8px; border-radius: 20px;
           color: var(--p0); background: var(--p0bg); margin-left: 6px; }
  .empty { color: var(--muted); font-size: 14px; }
</style>

<div class="wrap">
  <h1>Технический аудит сайтов</h1>
  <p class="sub">Новый прогон: <code>npm run audit -- example.com</code></p>

  ${sites.length ? `<div class="links">
    ${sites.map((s) => `
    <a href="${esc(s.slug)}/index.html">
      <div class="t">${esc(s.host)}${s.p0 ? `<span class="badge">${s.p0} P0</span>` : ''}</div>
      <div class="d">обновлено ${esc(new Date(s.generated).toISOString().replace('T', ' ').slice(0, 16))} UTC
        ${s.pages !== null ? ` · ${s.pages} стр.` : ''}</div>
    </a>`).join('')}
  </div>` : `<p class="empty">Пока ни одного отчёта. Запустите <code>npm run audit -- &lt;домен&gt;</code>.</p>`}
</div>
`;

writeFileSync(`${ROOT}/index.html`, html);
console.log(`[sites] → ${ROOT}/index.html  (${sites.length} сайт(ов))`);
