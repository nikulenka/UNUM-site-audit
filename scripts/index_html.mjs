/**
 * Генератор index.html — единой точки входа в отчёт.
 *
 * Данные вшиваются в страницу на момент генерации, а не подгружаются фетчем:
 * файл открывают с диска, а по file:// браузер запрещает читать соседние JSON.
 * Поэтому страница пересобирается после каждого прогона (`npm run index`,
 * последним шагом в `audit:all`).
 *
 * Отсутствующий отчёт — это «не проверяли», а не «проблем нет»; на странице
 * такие шаги помечены явно.
 *
 * Страница — часть самодостаточного бандла reports/<slug>/ (или docs/<slug>/ при
 * публикации): index.html и все reports/*.json лежат рядом, плоско, без вложенной
 * reports/-папки внутри. Корневой index.html над этой папкой — не то же самое:
 * это список сайтов, см. scripts/site_picker.mjs.
 */
import './lib/env.mjs';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { BASE, REPORTS } from './lib/env.mjs';

/**
 * Папка, в которой лежат отчёты этого сайта и куда пишется страница. Это
 * самодостаточный «бандл»: index.html и все reports/*.json — плоские соседи,
 * без вложенной reports/-папки внутри. Для публикации на Pages генератор
 * запускается с INDEX_BASE=docs/<slug>, чтобы набор плашек совпал с тем, что
 * реально скопировано туда — иначе на Pages появятся ссылки в никуда.
 */
const ROOT = process.env.INDEX_BASE || REPORTS;
const at = (p) => `${ROOT}/${p}`;

const load = (p) => {
  if (!existsSync(at(p))) return null;
  try { return JSON.parse(readFileSync(at(p), 'utf8')); } catch { return null; }
};
const has = (p) => existsSync(at(p));
// PDF аудита плагином claude-seo — имя файла содержит дату, ищем любой .pdf в папке.
// sources/*.html — сторонние материалы сводного аудита; заголовок плашки — из <title>.
const sourcePages = (() => {
  try {
    return readdirSync(at('sources')).filter((f) => f.endsWith('.html')).sort().map((f) => {
      const t = (readFileSync(at(`sources/${f}`), 'utf8').match(/<title>([^<]*)<\/title>/) || [])[1] || f;
      return [`sources/${f}`, t];
    });
  } catch { return []; }
})();
// sources/metrics.json — внешние метрики (например, Search Console), которых тулкит
// снаружи не видит: { source, cards: [{ n, l }] }. Показываются карточками наверху.
const extMetrics = load('sources/metrics.json');
const seoPdf = (() => { try { return readdirSync(at('claude-seo')).find((f) => f.endsWith('.pdf')) || null; } catch { return null; } })();

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripAnsi = (s) => String(s ?? '').replace(/\x1b\[[0-9;]*[A-Za-z]/g, '');
const pct = (n) => `${Math.round(n * 100)}%`;

const dns = load('dns.json');
const crawl = load('crawl.json');
const seo = load('seo.json');
const pw = load('playwright-results.json');
const lh = load('lighthouse/summary.json');

/* ---------- сводный аудит (AUDIT.md) ----------
 * Если AUDIT.md размечен как сводный — заголовки «### P1-3. …» в разделах P0/P1/P2 и под
 * каждым строка «**Оценка:** … · **Источник:** … · **Задача:** …», — главная показывает этот
 * ручной список без дублей, а автоматические находки тулкита уходят в свёрнутый блок.
 * Без такой разметки страница ведёт себя как раньше (другие сайты не затронуты).
 */
const unified = (() => {
  if (!has('AUDIT.md')) return [];
  const md = readFileSync(at('AUDIT.md'), 'utf8').split('\n');
  const items = [];
  for (let i = 0; i < md.length; i++) {
    const h = md[i].match(/^###\s+(P[0-2])-(\d+)\.\s+(.+)$/);
    if (!h) continue;
    const meta = md.slice(i + 1, i + 4).find((l) => l.startsWith('**Оценка:**')) || '';
    const field = (name) => ((meta.match(new RegExp(`\\*\\*${name}:\\*\\*\\s*([^·]+)`)) || [])[1] || '').trim();
    const effortText = field('Оценка');
    const nums = (effortText.match(/\d+(?:,\d+)?/g) || []).map((n) => Number(n.replace(',', '.')));
    const tasks = (field('Задачи') || field('Задача')).match(/\d+/g) || [];
    items.push({
      id: `${h[1]}-${h[2]}`, prio: h[1], title: h[3].replace(/`/g, ''),
      effortText, lo: nums[0] ?? 0, hi: nums[1] ?? nums[0] ?? 0, source: field('Источник'), tasks,
    });
  }
  return items;
})();
const uCounts = unified.reduce((acc, f) => ({ ...acc, [f.prio]: (acc[f.prio] || 0) + 1 }), {});
const uHours = unified.reduce((acc, f) => [acc[0] + f.lo, acc[1] + f.hi], [0, 0]).map((n) => Math.round(n));

// Полный обход sitemap (ручная проверка сверх тулкита) — если он есть, это точнее выборки краулера.
const sweep = load('extra/sitemap-sweep-indexed.json');
const sweepStat = Array.isArray(sweep) ? (() => {
  const uniq = new Map(sweep.map((r) => [r.url, r]));
  const bad = [...uniq.values()].filter((r) => r.status !== 200 || r.soft404).length;
  return { bad, total: uniq.size };
})() : null;

/* ---------- тесты ---------- */
function* iterSpecs(suite) {
  for (const s of suite.specs || []) yield s;
  for (const c of suite.suites || []) yield* iterSpecs(c);
}
function testStats() {
  if (!pw) return null;
  const stat = { expected: 0, unexpected: 0, flaky: 0, skipped: 0 };
  const failures = new Map();
  for (const suite of pw.suites || []) {
    for (const spec of iterSpecs(suite)) {
      for (const t of spec.tests || []) {
        const st = t.status || 'unknown';
        stat[st] = (stat[st] || 0) + 1;
        if (st === 'unexpected') {
          const msg = stripAnsi((t.results?.at(-1)?.error?.message) || '').split('\n')[0].slice(0, 200);
          const key = spec.title;
          if (!failures.has(key)) failures.set(key, { title: key, msg, projects: new Set() });
          failures.get(key).projects.add(t.projectName);
        }
      }
    }
  }
  return { stat, failures: [...failures.values()] };
}
const tests = testStats();

/* ---------- находки ---------- */
const findings = [];
const add = (priority, area, title, detail, repro, why) =>
  findings.push({ priority, area, title, detail, repro, why });

for (const f of dns?.findings || []) add(f.priority, 'DNS', f.title, f.detail, f.repro, f.why);

if (crawl) {
  const broken = crawl.brokenInternal || [];
  if (broken.length) {
    const groups = {};
    for (const p of broken) {
      const seg = new URL(p.url).pathname.split('/').filter(Boolean).slice(1, 3);
      const key = '/{loc}/' + seg.join('/');
      groups[key] = (groups[key] || 0) + 1;
    }
    const top = Object.entries(groups).sort((a, b) => b[1] - a[1]).slice(0, 6);
    add('P0', 'Ссылки', `Битые страницы: ${broken.length} из ${crawl.summary.crawled} обойдённых`,
      `Все ${crawl.summary.brokenInSitemap} заявлены в sitemap. Чаще всего: ` +
      top.map(([k, v]) => `${k} (${v})`).join(', '),
      'npm run crawl → crawl.json, поле brokenInternal',
      'Поисковик берёт URL из sitemap и получает 404 — страницы вылетают из индекса, пользователь по внутренней ссылке попадает в тупик.');
  }
  // Первый сегмент пути — локаль только на сайтах с /{loc}/... роутингом
  // (как theunum.io). На плоских сайтах (как ctt.by, WordPress-слаг сразу
  // после домена) первый сегмент — это сам слаг страницы, и любой обычный
  // редирект при переименовании поста (слаг A → слаг B) иначе ложно
  // прочитывается как «локаль A потеряла контент и отдаёт локаль B».
  const looksLikeLocale = (s) => /^[a-z]{2}(-[a-z]{2})?$/i.test(s || '');
  const locRedirects = (crawl.redirects || []).filter((r) => {
    try {
      const from = new URL(r.url).pathname.split('/')[1];
      const to = new URL(r.to).pathname.split('/')[1];
      return from !== to && looksLikeLocale(from) && looksLikeLocale(to);
    } catch { return false; }
  });
  if (locRedirects.length) {
    const langs = [...new Set(locRedirects.map((r) => new URL(r.url).pathname.split('/')[1]))].sort();
    add('P1', 'i18n', `Локали без своего контента: ${langs.join(', ')}`,
      `${locRedirects.length} URL меняют локаль при редиректе. Пример: ${locRedirects[0].url} → ${locRedirects[0].to}`,
      'npm run crawl → crawl.json, поле redirects',
      'Локаль заявлена в sitemap, но отдаёт чужой язык. Для поисковика это дубли и ложные сигналы, для пользователя — язык, которого он не просил.');
  }
  for (const e of crawl.brokenExternal || []) {
    const title = e.sameSite
      ? `Не отвечает поддомен того же сайта: ${e.url}`
      : `Битая внешняя ссылка: ${e.url}`;
    const why = e.sameSite
      ? 'Это не сторонний сайт, а другой поддомен того же продукта — ссылка ведёт «внутрь», но обходчик не смог получить ответ. Проверить вручную в браузере: код 0/«нет соединения» здесь бывает из-за строгости самого HTTP-клиента (см. AUDIT.md), а не обязательно из-за реальной недоступности.'
      : 'Ссылка ведёт на внешний сайт, который сейчас не отвечает так, как обходчик. Если это шаблонный плейсхолдер — он уехал в продакшен; если код 0/«нет соединения» — стоит перепроверить вручную, прежде чем считать находкой (см. AUDIT.md).';
    add('P2', 'Ссылки', title, `Код ответа: ${e.status || 'нет соединения'}`, 'crawl.json, поле brokenExternal', why);
  }
}

const seoByRule = seo?.summary?.byRule || {};
// [приоритет, заголовок, «почему важно», «как исправить»]
const RULE_TEXT = {
  'no-title': ['P0', 'Нет <title>', 'Страница без заголовка не ранжируется.', 'Добавить <title> в шаблон/CMS для этой страницы.'],
  'noindex': ['P0', 'Страница в noindex', 'Исключена из индекса — возможно, по ошибке.', 'Убрать <meta name="robots" content="noindex"> из <head>, если это не осознанное скрытие.'],
  'noindex-header': ['P0', 'X-Robots-Tag: noindex', 'Заголовок ответа сервера запрещает индексацию — незаметно в HTML, перекрывает любую разметку в <head>.', 'Убрать X-Robots-Tag: noindex на уровне сервера/CDN/хостинга.'],
  'no-canonical': ['P1', 'Нет canonical', 'Дубли не склеиваются.', 'Добавить <link rel="canonical" href="..."> в шаблон.'],
  'no-description': ['P1', 'Нет description', 'Сниппет в выдаче собирается наугад.', 'Заполнить meta description для перечисленных страниц (поле в CMS/SEO-плагине).'],
  'no-hreflang': ['P1', 'Нет hreflang', 'Языковые версии не связаны.', 'Добавить <link rel="alternate" hreflang="..."> с перекрёстными ссылками на остальные локали.'],
  'hreflang-self-only': ['P1', 'hreflang только на себя', 'Связи с другими локалями нет — сигнал бесполезен.', 'Добавить hreflang-ссылки на остальные языковые версии, не только на саму страницу.'],
  'hreflang-not-reciprocal': ['P1', 'hreflang без взаимности', 'Односторонние ссылки поисковик игнорирует целиком.', 'Добавить обратную hreflang-ссылку на странице-цели.'],
  'hreflang-xdefault': ['P2', 'x-default не на ту локаль', 'Пользователь без совпадения языка попадёт не туда.', 'Указать x-default на страницу локали по умолчанию.'],
  'lang-mismatch': ['P1', '<html lang> ≠ локаль в URL', 'Браузер и скринридер получают неверный язык.', 'Привести атрибут <html lang> в соответствие с локалью в URL.'],
  'h1': ['P1', 'H1 не единственный', 'Структура документа сломана.', 'Оставить один <h1> на странице: лишние понизить до <h2>/<h3>, отсутствующий — добавить.'],
  'duplicate-title': ['P1', 'Дубли title', 'Страницы конкурируют друг с другом в выдаче.', 'Прописать уникальный <title> для каждой из перечисленных страниц.'],
  'jsonld-broken': ['P1', 'JSON-LD не парсится', 'Разметка не читается — расширенные сниппеты не появятся.', 'Починить синтаксис JSON-LD (проверить в Google Rich Results Test).'],
  'duplicate-description': ['P2', 'Дубли description', 'Сниппеты одинаковые.', 'Прописать уникальный description для каждой из перечисленных страниц.'],
  'canonical-mismatch': ['P2', 'canonical на другой URL', 'Проверить, намеренно ли.', 'Открыть каждый URL и его canonical — подтвердить, что это осознанное объединение/редирект контента, а не случайность.'],
  'no-og-image': ['P2', 'Нет og:image', 'Ссылка в соцсетях без картинки.', 'Добавить <meta property="og:image" content="...">.'],
  'img-no-alt': ['P2', 'Картинки без alt', 'Недоступно скринридеру, теряется поиск по картинкам.', 'Добавить атрибут alt к <img> — в шаблоне, если картинки генерируются им, иначе вручную по страницам.'],
  'title-long': ['P2', 'Длинный title', 'Обрежется в выдаче.', 'Сократить <title> примерно до 60 символов.'],
  'description-long': ['P2', 'Длинный description', 'Обрежется в выдаче.', 'Сократить description примерно до 155–160 символов.'],
};
const seoUrlsByRule = {};
for (const f of seo?.findings || []) (seoUrlsByRule[f.rule] ??= []).push(f.url);
for (const [rule, count] of Object.entries(seoByRule)) {
  const [priority, title, why, howToFix] = RULE_TEXT[rule] || ['P2', rule, '', ''];
  const urls = seoUrlsByRule[rule] || [];
  const sample = urls.slice(0, 5).join('\n') + (urls.length > 5 ? `\n…и ещё ${urls.length - 5}` : '');
  add(priority, 'SEO', `${title} — ${count}`,
    `Правило «${rule}», затронуто страниц: ${count}. Где именно:\n${sample}`,
    `seo.json → findings, где rule="${rule}" (полный список с деталями — audit.xlsx, лист «Находки»)`,
    [why, howToFix].filter(Boolean).join(' '));
}

for (const f of tests?.failures || []) {
  add('P1', 'Тесты', f.title, stripAnsi(f.msg),
    `npx playwright test -g "${f.title}"`, `Проверка не прошла в проектах: ${[...f.projects].join(', ')}.`);
}

/** Склонение существительного после числа: 1 строка, 2 строки, 5 строк. */
const plural = (n, one, few, many) => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

const ORDER = { P0: 0, P1: 1, P2: 2 };
findings.sort((a, b) => (ORDER[a.priority] ?? 9) - (ORDER[b.priority] ?? 9) || a.area.localeCompare(b.area));
const counts = findings.reduce((acc, f) => ({ ...acc, [f.priority]: (acc[f.priority] || 0) + 1 }), {});

/* ---------- покрытие ---------- */
const steps = [
  ['DNS зоны', dns, 'npm run dns', dns ? `хостов: ${dns.hosts.length}, живых адресов: ${dns.alive.length}, мёртвых: ${dns.dead.length}` : ''],
  ['Обход ссылок', crawl, 'npm run crawl', crawl ? `страниц: ${crawl.summary.crawled} из ${crawl.sitemap.total} в sitemap` : ''],
  ['SEO-снапшот', seo, 'npm run seo', seo ? `страниц: ${seo.analyzed}, находок: ${seo.summary.findings}` : ''],
  ['Playwright', pw, 'npm run test:e2e', tests ? `прошло ${tests.stat.expected}, упало ${tests.stat.unexpected}, нестабильных ${tests.stat.flaky}` : ''],
  ['Lighthouse', lh, 'npm run lh', lh ? `страниц: ${lh.length}` : ''],
];

/* ---------- ссылки на артефакты ---------- */
const lhFiles = has('lighthouse')
  ? readdirSync(at('lighthouse')).filter((f) => f.endsWith('.html')).sort()
  : [];

const projectPath = resolve(at('index.html'));
const generated = new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC';

const badge = (p) => `<span class="badge ${p.toLowerCase()}">${p}</span>`;

const html = `<title>UNUM — отчёт аудита</title>
<style>
  :root {
    --bg: #f7f7f8; --panel: #ffffff; --ink: #16181d; --muted: #5c6270; --line: #e3e5ea;
    --p0: #b42318; --p0bg: #fee4e2; --p1: #b54708; --p1bg: #fef0c7; --p2: #175cd3; --p2bg: #d1e9ff;
    --ok: #067647; --okbg: #d3f8df; --link: #1550c5;
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      --bg: #101216; --panel: #181b21; --ink: #e8eaee; --muted: #9aa1ae; --line: #2a2f38;
      --p0: #ff9c93; --p0bg: #4a1512; --p1: #f6c66a; --p1bg: #43290a; --p2: #8ec2ff; --p2bg: #10305e;
      --ok: #7ee2a8; --okbg: #0e3b25; --link: #8ab4ff;
    }
  }
  :root[data-theme="dark"] {
    --bg: #101216; --panel: #181b21; --ink: #e8eaee; --muted: #9aa1ae; --line: #2a2f38;
    --p0: #ff9c93; --p0bg: #4a1512; --p1: #f6c66a; --p1bg: #43290a; --p2: #8ec2ff; --p2bg: #10305e;
    --ok: #7ee2a8; --okbg: #0e3b25; --link: #8ab4ff;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--bg); color: var(--ink);
    font: 15px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 40px 24px 80px; }
  .quick { display: flex; flex-wrap: wrap; gap: 10px; margin: 0 0 26px; }
  .quick a { display: inline-block; padding: 9px 14px; border: 1px solid var(--line); border-radius: 9px;
             background: var(--panel); color: var(--ink); text-decoration: none; font-weight: 600; font-size: 14px; }
  .quick a.main { background: var(--link); border-color: var(--link); color: #fff; }
  .quick a:hover { border-color: var(--link); }
  td.id a { font-weight: 600; text-decoration: none; white-space: nowrap; }
  td.src, td.eff { color: var(--muted); font-size: 13px; white-space: nowrap; }
  details.raw > summary { font-size: 15px; color: var(--ink); font-weight: 600; margin: 40px 0 10px; }
  h1 { font-size: 27px; margin: 0 0 6px; letter-spacing: -.02em; }
  h2 { font-size: 19px; margin: 44px 0 14px; letter-spacing: -.01em; }
  .sub { color: var(--muted); margin: 0 0 28px; font-size: 14px; }
  .sub a { color: var(--link); }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
  .card { background: var(--panel); border: 1px solid var(--line); border-radius: 10px; padding: 14px 16px; }
  .card .n { font-size: 27px; font-weight: 620; letter-spacing: -.02em; }
  .card .l { color: var(--muted); font-size: 13px; margin-top: 2px; }
  .card.p0 .n { color: var(--p0); } .card.p1 .n { color: var(--p1); } .card.p2 .n { color: var(--p2); }
  .scroll { overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); }
  table { border-collapse: collapse; width: 100%; font-size: 14px; }
  th, td { text-align: left; padding: 10px 14px; border-bottom: 1px solid var(--line); vertical-align: top; }
  th { font-weight: 600; color: var(--muted); font-size: 12.5px; text-transform: uppercase; letter-spacing: .04em; white-space: nowrap; }
  tr:last-child td { border-bottom: 0; }
  code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px;
         background: var(--bg); border: 1px solid var(--line); border-radius: 5px; padding: 1px 5px; }
  .badge { display: inline-block; font-size: 12px; font-weight: 650; padding: 2px 8px; border-radius: 20px; white-space: nowrap; }
  .badge.p0 { color: var(--p0); background: var(--p0bg); }
  .badge.p1 { color: var(--p1); background: var(--p1bg); }
  .badge.p2 { color: var(--p2); background: var(--p2bg); }
  .badge.ok { color: var(--ok); background: var(--okbg); }
  .why { color: var(--muted); font-size: 13px; margin-top: 5px; white-space: pre-wrap; }
  a { color: var(--link); }
  .links { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; }
  .links a { display: block; background: var(--panel); border: 1px solid var(--line); border-radius: 10px;
             padding: 13px 16px; text-decoration: none; color: var(--ink); }
  .links a:hover { border-color: var(--link); }
  .links .t { font-weight: 600; font-size: 14.5px; }
  .links .d { color: var(--muted); font-size: 13px; margin-top: 2px; }
  .links .path { margin-top: 8px; }
  .links .path code { font-size: 11.5px; color: var(--muted); }
  .links a.dead { opacity: .55; pointer-events: none; }
  .note { background: var(--panel); border: 1px solid var(--line); border-left: 3px solid var(--p1);
          border-radius: 8px; padding: 14px 16px; margin: 16px 0; font-size: 14px; }
  .lhbar { display: inline-block; min-width: 34px; text-align: center; border-radius: 5px; padding: 1px 6px; font-weight: 600; font-size: 13px; }
  details summary { cursor: pointer; color: var(--muted); font-size: 14px; padding: 6px 0; }
  ul.plain { padding-left: 18px; margin: 8px 0; }
  ul.plain li { margin: 4px 0; }
</style>

<div class="wrap">
  <p class="sub" style="margin-bottom:6px"><a href="../index.html">← все сайты</a></p>
  <h1>${unified.length ? 'Аудит' : 'Технический аудит'} ${esc(new URL(BASE).hostname)}</h1>
  <p class="sub">${unified.length ? `Сводный: технический тулкит + SEO-плагин claude-seo${sourcePages.length ? ' + материалы команды' : ''}, дубли убраны · ` : ''}Прогон ${esc(generated)} · <a href="${esc(BASE)}">${esc(BASE)}</a></p>

  ${unified.length ? `<nav class="quick">
    ${has('audit.html') ? '<a class="main" href="audit.html">Полный отчёт</a>' : has('AUDIT.md') ? '<a class="main" href="AUDIT.md">Полный отчёт</a>' : ''}
    ${has('tasks.html') ? '<a href="tasks.html">План для разработчика</a>' : has('TASKS.md') ? '<a href="TASKS.md">План для разработчика</a>' : ''}
    ${has('claude-seo/report.html') ? '<a href="claude-seo/report.html">Отчёт плагина claude-seo</a>' : ''}
    ${seoPdf ? `<a href="claude-seo/${esc(seoPdf)}">PDF</a>` : ''}
    ${has('audit.xlsx') ? '<a href="audit.xlsx">Таблица (xlsx)</a>' : ''}
  </nav>` : ''}

  <div class="cards">
    ${unified.length ? `
    <div class="card p0"><div class="n">${uCounts.P0 || 0}</div><div class="l">P0 — ломает индексацию или продукт</div></div>
    <div class="card p1"><div class="n">${uCounts.P1 || 0}</div><div class="l">P1 — заметно вредит</div></div>
    <div class="card p2"><div class="n">${uCounts.P2 || 0}</div><div class="l">P2 — гигиена</div></div>
    <div class="card"><div class="n">${uHours[0]}–${uHours[1]} ч</div><div class="l">оценка работ по всем пунктам</div></div>
    ${(extMetrics?.cards || []).map((c) => `<div class="card"><div class="n">${esc(c.n)}</div><div class="l">${esc(c.l)}</div></div>`).join('')}
    ${sweepStat ? `<div class="card"><div class="n">${sweepStat.bad}/${sweepStat.total}</div><div class="l">URL в sitemap не работают</div></div>` : ''}` : `
    <div class="card p0"><div class="n">${counts.P0 || 0}</div><div class="l">P0 — ломает продукт</div></div>
    <div class="card p1"><div class="n">${counts.P1 || 0}</div><div class="l">P1 — заметно вредит</div></div>
    <div class="card p2"><div class="n">${counts.P2 || 0}</div><div class="l">P2 — гигиена</div></div>
    ${crawl ? `<div class="card"><div class="n">${crawl.summary.broken}/${crawl.summary.crawled}</div><div class="l">страниц отдают 404</div></div>` : ''}`}
    ${tests ? `<div class="card"><div class="n">${tests.stat.unexpected}/${tests.stat.expected + tests.stat.unexpected}</div><div class="l">тестов упало</div></div>` : ''}
  </div>

  ${unified.length ? `
  <h2>Проблемы</h2>
  <p class="sub" style="margin-bottom:14px">Каждая проблема — один раз, из всех источников. Номер ведёт к описанию с воспроизведением, задача — к шагам исправления.</p>
  <div class="scroll"><table>
    <tr><th>Приоритет</th><th>№</th><th>Проблема</th><th>Источник</th><th>Оценка</th><th>Задача</th></tr>
    ${unified.map((f) => `
    <tr>
      <td>${badge(f.prio)}</td>
      <td class="id"><a href="${has('audit.html') ? 'audit.html' : 'AUDIT.md'}#${f.id.toLowerCase()}">${esc(f.id)}</a></td>
      <td>${esc(f.title)}</td>
      <td class="src">${esc(f.source)}</td>
      <td class="eff">${esc(f.effortText.replace(/\s*\(.*$/, ''))}</td>
      <td class="id">${f.tasks.map((t) => `<a href="${has('tasks.html') ? 'tasks.html' : 'TASKS.md'}#t-${t}">${esc(t)}</a>`).join(', ') || '—'}</td>
    </tr>`).join('')}
  </table></div>` : ''}

  ${dns && dns.dead.length ? `
  <div class="note">
    <strong>Прежде чем читать цифры.</strong> У зоны расщеплён DNS: адрес
    <code>${esc(dns.dead[0])}</code> не отвечает ни на 443, ни на 80, и отдаётся он для всех хостов,
    включая <code>api.${esc(new URL(BASE).hostname)}</code>. По системному резолверу туда уходит
    <strong>${pct(dns.deadShareSystemResolver)}</strong> запросов. Все прогоны в этом отчёте сделаны
    с пиннингом на живой адрес <code>${esc(dns.alive[0])}</code> — иначе результаты были бы шумом.
    Это значит, что <em>остальные находки описывают сайт в его лучшем случае</em>: у части посетителей
    он не открывается вовсе.
  </div>` : ''}

  <h2>Покрытие</h2>
  <p class="sub" style="margin-bottom:14px">Отсутствие шага — это «не проверяли», а не «проблем нет».</p>
  <div class="scroll"><table>
    <tr><th>Шаг</th><th>Статус</th><th>Результат</th><th>Команда</th></tr>
    ${steps.map(([name, data, cmd, detail]) => `
    <tr>
      <td>${esc(name)}</td>
      <td>${data ? '<span class="badge ok">прогнан</span>' : '<span class="badge p1">не прогонялся</span>'}</td>
      <td>${esc(detail)}</td>
      <td><code>${esc(cmd)}</code></td>
    </tr>`).join('')}
  </table></div>

  ${unified.length ? `<details class="raw"><summary>Автоматические находки тулкита — ${findings.length} строк (сырые, до ручной проверки; итоговый список — «Проблемы» выше)</summary>` : '<h2>Находки</h2>'}
  <p class="sub" style="margin-bottom:14px">Здесь сгруппировано по типу — ${findings.length} ${plural(findings.length, 'строка', 'строки', 'строк')}.
  В <code>audit.xlsx</code> то же самое разложено постранично: по одной записи на каждую
  затронутую страницу, поэтому там счёт идёт на сотни.</p>
  <div class="scroll"><table>
    <tr><th>Приоритет</th><th>Область</th><th>Что</th><th>Как воспроизвести</th></tr>
    ${findings.map((f) => `
    <tr>
      <td>${badge(f.priority)}</td>
      <td>${esc(f.area)}</td>
      <td>
        <strong>${esc(f.title)}</strong>
        ${f.detail ? `<div class="why">${esc(f.detail)}</div>` : ''}
        ${f.why ? `<div class="why"><em>${esc(f.why)}</em></div>` : ''}
      </td>
      <td><code>${esc((f.repro || '').split('\n')[0])}</code></td>
    </tr>`).join('')}
  </table></div>
  ${unified.length ? '</details>' : ''}

  ${lh && lh.length ? `
  <h2>Lighthouse</h2>
  <div class="scroll"><table>
    <tr><th>Страница</th><th>Perf</th><th>A11y</th><th>Best pr.</th><th>SEO</th><th>LCP</th><th>CLS</th><th>TBT</th></tr>
    ${lh.map((r) => {
      const cell = (v) => {
        if (v === undefined || v === null) return '<td>—</td>';
        const cls = v >= 90 ? 'ok' : v >= 50 ? 'p1' : 'p0';
        return `<td><span class="lhbar badge ${cls}">${v}</span></td>`;
      };
      return `<tr><td><code>${esc(r.url)}</code></td>${cell(r.perf)}${cell(r.a11y)}${cell(r.bp)}${cell(r.seo)}
        <td>${esc(r.LCP || '—')}</td><td>${esc(r.CLS ?? '—')}</td><td>${esc(r.TBT || '—')}</td></tr>`;
    }).join('')}
  </table></div>` : ''}

  ${dns ? `
  <h2>DNS зоны</h2>
  <div class="scroll"><table>
    <tr><th>Хост</th><th>Адрес</th><th>443</th><th>80</th><th>NS расходятся</th></tr>
    ${Object.entries(dns.perHost).flatMap(([host, v]) =>
      (v.addresses || []).map((ip) => {
        const r = dns.reachability?.[ip] || {};
        return `<tr><td><code>${esc(host)}</code></td><td><code>${esc(ip)}</code></td>
          <td>${r.tcp443 ? '<span class="badge ok">отвечает</span>' : '<span class="badge p0">мёртв</span>'}</td>
          <td>${r.tcp80 ? '<span class="badge ok">отвечает</span>' : '<span class="badge p0">мёртв</span>'}</td>
          <td>${v.nsDisagree ? '<span class="badge p0">да</span>' : 'нет'}</td></tr>`;
      })).join('')}
  </table></div>` : ''}

  <h2>Подробные отчёты</h2>
  <div id="artifacts-warning" hidden class="note">
    <strong>Эти ссылки работают только из папки проекта.</strong> Страница сейчас открыта не с диска,
    а по <code id="proto"></code>, и файлы рядом с ней недоступны — клик даст 404. Открыть исходник:
    <code>${esc(projectPath)}</code>
  </div>
  <div class="links" id="artifacts">
    ${[
      ['audit.html', 'Отчёт с приоритетами', 'AUDIT.md — находки P0/P1/P2, как воспроизвести, оценки', has('audit.html')],
      ['AUDIT.md', 'Отчёт с приоритетами', 'находки P0/P1/P2, как воспроизвести, оценки', has('AUDIT.md') && !has('audit.html')],
      ['comparison.html', 'Сравнение с предыдущим аудитом', 'динамика метрик, что исправлено и что появилось нового', has('comparison.html')],
      ['tasks.html', 'Задачи для разработчика', 'TASKS.md — пошаговый план исправлений с критериями готовности', has('tasks.html')],
      ['TASKS.md', 'Задачи для разработчика', 'пошаговый план исправлений с критериями готовности', has('TASKS.md') && !has('tasks.html')],
      ['claude-seo/report.html', 'SEO-аудит плагином claude-seo', 'Health Score, E-E-A-T, schema, hreflang, GEO — отдельный аудит с перепроверкой', has('claude-seo/report.html')],
      ['claude-seo/FULL-AUDIT-REPORT.md', 'SEO-аудит плагином claude-seo', 'Health Score, E-E-A-T, schema, hreflang, GEO — отдельный аудит с перепроверкой', has('claude-seo/FULL-AUDIT-REPORT.md') && !has('claude-seo/report.html')],
      [`claude-seo/${seoPdf}`, 'SEO-аудит, PDF', 'тот же аудит claude-seo в PDF (генератор плагина)', !!seoPdf],
      ...sourcePages.map(([href, t]) => [href, t, 'материал команды, вошедший в сводный аудит', true]),
      ['audit.xlsx', 'Сводная таблица', 'находки, страницы, DNS, Lighthouse, покрытие', has('audit.xlsx')],
      ['playwright/index.html', 'Отчёт Playwright', 'каждый тест, трейсы, скриншоты и видео падений', has('playwright/index.html')],
      ['playwright-results.json', 'Результаты тестов', 'playwright-results.json — статус каждого теста и текст падения', has('playwright-results.json') && !has('playwright/index.html')],
      ['crawl.json', 'Обход сайта', 'коды ответов, редиректы, битые ссылки', !!crawl],
      ['seo.json', 'SEO-снапшот', 'мета, hreflang, JSON-LD по каждой странице', !!seo],
      ['dns.json', 'Состояние DNS', 'адреса, доступность, распределение по резолверам', !!dns],
      ['captured-rates.json', 'Снятые курсы', 'вход для независимого эталона', has('captured-rates.json')],
    ].filter(([, , , present]) => present).map(([href, title, desc]) => `
    <a href="${esc(href)}"><div class="t">${esc(title)}</div><div class="d">${esc(desc)}</div>
      <div class="path"><code>${esc(href)}</code></div></a>`).join('')}
  </div>

  ${lhFiles.length ? `
  <details>
    <summary>Отчёты Lighthouse по страницам (${lhFiles.length})</summary>
    <ul class="plain">
      ${lhFiles.map((f) => `<li><a href="lighthouse/${esc(f)}">${esc(f.replace(/\.html$/, ''))}</a></li>`).join('')}
    </ul>
  </details>` : ''}

  <h2>Границы этого отчёта</h2>
  <ul class="plain">
    <li>Бэкенд не проверялся напрямую — только через наблюдаемое поведение.</li>
    <li>axe ловит примерно треть проблем доступности: зелёный прогон не значит «доступно», красный значит «точно нет».</li>
    <li>Lighthouse даёт лабораторные метрики, не полевые. Для полевых нужен CrUX или RUM.</li>
    <li>Обойдено ${crawl ? crawl.summary.crawled : '—'} страниц из ${crawl ? crawl.sitemap.total : '—'} в sitemap: выборка равномерна по локалям и секциям, но это выборка.</li>
    <li>Доступность сайта из разных стран не измерялась — пиннинг адреса эту разницу обходит, а не проверяет.</li>
  </ul>

  <p class="sub" style="margin-top:36px">Пересобрать страницу: <code>npm run index</code>. Полный цикл: <code>npm run audit -- ${esc(new URL(BASE).hostname)}</code>.<br>
  Исходник: <code>${esc(projectPath)}</code></p>
</div>

<script>
  // Файлы отчётов лежат рядом с index.html. Проверяем это фактически, а не по
  // протоколу: страница может быть и на диске, и на GitHub Pages рядом со своими
  // артефактами, и в предпросмотре без них. Гасим плашки только там, где файлов
  // действительно нет, иначе рабочие ссылки объявляются мёртвыми зря.
  (function () {
    var box = document.getElementById('artifacts');
    if (!box) return;
    var first = box.querySelector('a');
    if (!first) return;

    function markUnavailable() {
      var warn = document.getElementById('artifacts-warning');
      var where = document.getElementById('proto');
      if (where) where.textContent = location.protocol + '//' + location.host;
      if (warn) warn.hidden = false;
      [].forEach.call(box.querySelectorAll('a'), function (a) { a.classList.add('dead'); });
      [].forEach.call(document.querySelectorAll('details a'), function (a) { a.classList.add('dead'); });
    }

    // По file:// fetch запрещён политикой браузера, а файлы при этом на месте —
    // проверять там нечего и незачем.
    if (location.protocol === 'file:') return;

    fetch(first.getAttribute('href'), { method: 'HEAD' })
      .then(function (r) { if (!r.ok) markUnavailable(); })
      .catch(markUnavailable);
  })();
</script>
`;

writeFileSync(at('index.html'), html);
console.log(`[index] → ${at('index.html')}  (находок ${findings.length}: ` +
  Object.entries(counts).sort().map(([k, v]) => `${k}:${v}`).join(' ') + ')');
