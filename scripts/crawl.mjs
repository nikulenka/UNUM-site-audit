/**
 * Краулер: карта сайта из sitemap + обход внутренних ссылок, коды ответов,
 * редиректы, битые внутренние и внешние ссылки, сверка sitemap ↔ фактический обход.
 *
 * Навигация на сайте рендерится на клиенте, поэтому sitemap — основной источник
 * маршрутов, а обход ссылок из HTML только дополняет его. Выборка из сайтмапов
 * равномерная по локалям и секциям, чтобы лимит страниц не съел одни новости.
 *
 * Выход: <REPORTS>/crawl.json
 */
import './lib/env.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
import * as cheerio from 'cheerio';
import pLimit from 'p-limit';
import { BASE, ORIGIN, HOST, REPORTS } from './lib/env.mjs';
import { getText, head } from './lib/net.mjs';
import { resolvePin } from './lib/pin.mjs';

const MAX = Number(process.env.CRAWL_MAX_PAGES || 400);
const CONC = Number(process.env.CRAWL_CONCURRENCY || 4);
const limit = pLimit(CONC);

const pages = new Map();
const external = new Map();

function normalize(href, from) {
  try {
    const u = new URL(href, from);
    if (!/^https?:$/.test(u.protocol)) return null;
    u.hash = '';
    if (u.pathname.length > 1 && u.pathname.endsWith('/')) u.pathname = u.pathname.slice(0, -1);
    return u.toString();
  } catch { return null; }
}

const isInternal = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') === HOST.replace(/^www\./, ''); } catch { return false; } };
// Поддомен того же сайта (edi.ctt.by при HOST=ctt.by) технически другой origin —
// isInternal() его не признаёт, — но в отчёте это не «внешняя ссылка» на
// сторонний сайт, а часть того же продукта. Сравнение по двум последним
// лейблам хоста — грубое (сломается на eTLD+1 вида co.uk), но для ccTLD вида
// .by этого достаточно и не хуже остального пиннинга/классификации в тулките.
const ROOT_DOMAIN = HOST.replace(/^www\./, '').split('.').slice(-2).join('.');
const isSameSite = (u) => { try { const h = new URL(u).hostname; return h === ROOT_DOMAIN || h.endsWith(`.${ROOT_DOMAIN}`); } catch { return false; } };
const localeOf = (u) => { try { return new URL(u).pathname.split('/')[1] || '(root)'; } catch { return '?'; } };
const sectionOf = (u) => { try { const p = new URL(u).pathname.split('/').filter(Boolean); return p[1] || '(index)'; } catch { return '?'; } };

/** Рекурсивно раскрыть индекс сайтмапов. Возвращает { children: {name: [urls]}, all: [urls] }. */
async function fetchSitemaps() {
  const roots = [`${ORIGIN}/sitemap.xml`, `${ORIGIN}/sitemap_index.xml`, `${ORIGIN}/sitemap-0.xml`];
  const children = {};
  const seen = new Set();

  const load = async (url, depth = 0) => {
    if (depth > 3 || seen.has(url)) return;
    seen.add(url);
    const r = await getText(url);
    if (!r.ok || r.status !== 200 || !r.body) return;
    const locs = [...r.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    if (/<sitemapindex/i.test(r.body)) {
      for (const child of locs) await load(child, depth + 1);
    } else {
      const name = url.split('/').pop().replace(/\.xml$/, '');
      children[name] = locs.map((u) => normalize(u, url)).filter(Boolean);
    }
  };

  for (const root of roots) {
    await load(root);
    if (Object.keys(children).length) break;
  }
  const all = [...new Set(Object.values(children).flat())];
  return { children, all };
}

/** Равномерная выборка: по очереди берём по одному URL из каждого сайтмапа. */
function sample(children, cap) {
  const buckets = Object.entries(children).map(([name, urls]) => ({ name, urls: [...urls] }));
  const out = [];
  let i = 0;
  while (out.length < cap && buckets.some((b) => b.urls.length)) {
    const b = buckets[i % buckets.length];
    if (b.urls.length) out.push(b.urls.shift());
    i++;
  }
  return out;
}

async function visit(url) {
  if (pages.has(url) || pages.size >= MAX) return;
  pages.set(url, { status: null });
  const r = await getText(url);
  const rec = {
    status: r.status,
    ms: r.ms,
    attempts: r.attempts,
    locale: localeOf(url),
    section: sectionOf(url),
  };
  if (!r.ok) rec.error = r.error;
  if (r.finalUrl && normalize(r.finalUrl, url) !== url) rec.finalUrl = r.finalUrl;
  if (r.contentType) rec.contentType = r.contentType;

  const html = /html/i.test(r.contentType || '') ? r.body : null;
  if (html) {
    const $ = cheerio.load(html);
    rec.title = $('title').first().text().trim() || null;
    rec.h1 = $('h1').first().text().trim() || null;
    rec.bytes = html.length;
    const links = [];
    $('a[href]').each((_, el) => {
      const n = normalize($(el).attr('href'), url);
      if (!n) return;
      links.push(n);
      if (!isInternal(n)) {
        if (!external.has(n)) external.set(n, { from: [] });
        if (external.get(n).from.length < 5) external.get(n).from.push(url);
      }
    });
    rec.internalLinks = links.filter(isInternal).length;
    rec.externalLinks = links.length - rec.internalLinks;
    pages.set(url, rec);
    return links.filter(isInternal);
  }
  pages.set(url, rec);
  return [];
}

const main = async () => {
  mkdirSync(REPORTS, { recursive: true });
  const pin = await resolvePin();
  console.log(`[crawl] base=${BASE} pin=${pin.ip} (${pin.source}) max=${MAX} conc=${CONC}`);

  const { children, all } = await fetchSitemaps();
  console.log(`[crawl] sitemap: ${Object.keys(children).length} файлов, ${all.length} URL`);

  const seeds = [normalize(BASE, BASE), ...sample(children, MAX)];
  let frontier = [...new Set(seeds)];
  let depth = 0;

  while (frontier.length && pages.size < MAX && depth < 4) {
    const batch = frontier.slice(0, MAX - pages.size);
    const found = await Promise.all(batch.map((u) => limit(() => visit(u))));
    const next = [...new Set(found.flat().filter(Boolean))].filter((u) => !pages.has(u));
    frontier = next;
    depth++;
    console.log(`[crawl] уровень ${depth}: посещено ${pages.size}, в очереди ${frontier.length}`);
  }

  console.log(`[crawl] внешние ссылки: ${external.size}`);
  const ext = [...external.keys()];
  await Promise.all(ext.map((u) => limit(async () => {
    const r = await head(u);
    Object.assign(external.get(u), { status: r.status, ms: r.ms, error: r.error });
  })));

  const crawled = new Set(pages.keys());
  const sitemapSet = new Set(all);
  const entries = [...pages.entries()].map(([url, v]) => ({ url, ...v }));

  const byLocale = {};
  for (const p of entries) {
    byLocale[p.locale] ??= { pages: 0, broken: 0 };
    byLocale[p.locale].pages++;
    if (p.status >= 400 || p.status === 0) byLocale[p.locale].broken++;
  }

  const brokenInternal = entries.filter((p) => p.status >= 400 || p.status === 0);
  const sitemapBroken = brokenInternal.filter((p) => sitemapSet.has(p.url));

  const out = {
    generatedAt: new Date().toISOString(),
    base: BASE,
    pinnedIp: pin.ip,
    sitemap: { files: Object.keys(children), total: all.length, perFile: Object.fromEntries(Object.entries(children).map(([k, v]) => [k, v.length])) },
    summary: {
      crawled: pages.size,
      broken: brokenInternal.length,
      brokenInSitemap: sitemapBroken.length,
      redirects: entries.filter((p) => p.finalUrl).length,
      externalChecked: external.size,
      externalBroken: [...external.values()].filter((v) => v.status >= 400 || v.status === 0).length,
      missingTitle: entries.filter((p) => /html/i.test(p.contentType || '') && !p.title).length,
      missingH1: entries.filter((p) => /html/i.test(p.contentType || '') && !p.h1).length,
    },
    byLocale,
    brokenInternal,
    brokenInSitemap: sitemapBroken,
    redirects: entries.filter((p) => p.finalUrl).map((p) => ({ url: p.url, to: p.finalUrl, status: p.status })),
    brokenExternal: [...external.entries()].filter(([, v]) => v.status >= 400 || v.status === 0).map(([url, v]) => ({ url, sameSite: isSameSite(url), ...v })),
    inSitemapNotCrawled: [...sitemapSet].filter((u) => !crawled.has(u)).slice(0, 200),
    crawledNotInSitemap: [...crawled].filter((u) => sitemapSet.size && !sitemapSet.has(u)),
    pages: entries,
  };

  writeFileSync(`${REPORTS}/crawl.json`, JSON.stringify(out, null, 2));
  console.log(`[crawl] → ${REPORTS}/crawl.json`);
  console.table(out.summary);
};

main().catch((e) => { console.error(e); process.exit(1); });
