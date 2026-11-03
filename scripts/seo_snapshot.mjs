/**
 * SEO-снапшот по страницам из <REPORTS>/crawl.json: мета, canonical, hreflang,
 * структура заголовков, JSON-LD, OG/Twitter, дубли title и description.
 *
 * Работает по серверному HTML — именно его видит краулер поисковика. Расхождение
 * серверного и гидратированного DOM проверяется отдельно, в seo.spec.ts (tests/sites/<slug>/).
 *
 * Выход: <REPORTS>/seo.json
 */
import './lib/env.mjs';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import * as cheerio from 'cheerio';
import pLimit from 'p-limit';
import { BASE, REPORTS } from './lib/env.mjs';
import { getText } from './lib/net.mjs';

const CONC = Number(process.env.CRAWL_CONCURRENCY || 4);
const limit = pLimit(CONC);

function extract(url, html, robotsHeader) {
  const $ = cheerio.load(html);
  const meta = (sel, attr = 'content') => $(sel).first().attr(attr)?.trim() || null;

  const hreflang = [];
  $('link[rel="alternate"][hreflang]').each((_, el) => {
    hreflang.push({ lang: $(el).attr('hreflang'), href: $(el).attr('href') });
  });

  const jsonld = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = $(el).contents().text();
    try {
      const parsed = JSON.parse(raw);
      const types = (Array.isArray(parsed) ? parsed : [parsed]).map((x) => x['@type']).filter(Boolean);
      jsonld.push({ ok: true, types });
    } catch (e) {
      jsonld.push({ ok: false, error: String(e.message), sample: raw.slice(0, 120) });
    }
  });

  const headings = {};
  for (const h of ['h1', 'h2', 'h3']) headings[h] = $(h).length;

  const imgs = $('img');
  // Только отсутствующий атрибут alt — находка. alt="" — правильная разметка
  // декоративной картинки (WCAG H67), её считаем отдельно и в находки не пишем.
  const imgsNoAlt = imgs.filter((_, el) => $(el).attr('alt') === undefined).length;
  const imgsEmptyAlt = imgs.filter((_, el) => $(el).attr('alt') !== undefined && !$(el).attr('alt').trim()).length;

  return {
    url,
    locale: new URL(url).pathname.split('/')[1] || '(root)',
    lang: $('html').attr('lang') || null,
    dir: $('html').attr('dir') || null,
    title: $('title').first().text().trim() || null,
    titleLength: ($('title').first().text().trim() || '').length,
    description: meta('meta[name="description"]'),
    descriptionLength: (meta('meta[name="description"]') || '').length,
    canonical: meta('link[rel="canonical"]', 'href'),
    robots: meta('meta[name="robots"]'),
    robotsHeader: robotsHeader || null,
    hreflang,
    og: {
      title: meta('meta[property="og:title"]'),
      description: meta('meta[property="og:description"]'),
      image: meta('meta[property="og:image"]'),
      url: meta('meta[property="og:url"]'),
      type: meta('meta[property="og:type"]'),
    },
    twitter: {
      card: meta('meta[name="twitter:card"]'),
      title: meta('meta[name="twitter:title"]'),
      image: meta('meta[name="twitter:image"]'),
    },
    headings,
    h1Text: $('h1').first().text().trim() || null,
    jsonld,
    images: { total: imgs.length, withoutAlt: imgsNoAlt, emptyAlt: imgsEmptyAlt },
    bytes: html.length,
  };
}

/** Путь похож на код локали (en, ru, en-US), а не на произвольный сегмент
 *  вроде /about — иначе одноязычный сайт с плоскими путями ловит ложные
 *  находки по hreflang/lang, как будто он мультиязычный. */
const looksLikeLocale = (s) => /^[a-z]{2}(-[a-z]{2})?$/i.test(s || '');

function audit(pages) {
  const findings = [];
  const add = (priority, rule, url, detail) => findings.push({ priority, rule, url, detail });

  // Требовать hreflang имеет смысл только если сайт сам заявил о мультиязычности —
  // объявив его хотя бы на одной странице. Иначе «нет hreflang» — не находка,
  // а нормальное поведение одноязычного сайта.
  const multilingual = pages.some((p) => p.hreflang.length > 0);

  const byTitle = new Map();
  const byDesc = new Map();

  for (const p of pages) {
    if (!p.title) add('P0', 'no-title', p.url, 'У страницы нет <title>');
    if (/noindex/i.test(p.robots || '')) add('P0', 'noindex', p.url, `meta robots: ${p.robots}`);
    // X-Robots-Tag не виден в HTML вообще — только в HTTP-заголовках ответа.
    // Ставится на уровне сервера/CDN и перекрывает любую разметку в <head>.
    if (/noindex/i.test(p.robotsHeader || '')) add('P0', 'noindex-header', p.url, `HTTP-заголовок X-Robots-Tag: ${p.robotsHeader}`);
    if (!p.canonical) add('P1', 'no-canonical', p.url, 'Нет rel=canonical');
    else if (p.canonical.replace(/\/$/, '') !== p.url.replace(/\/$/, '')) {
      add('P2', 'canonical-mismatch', p.url, `canonical указывает на ${p.canonical}`);
    }
    if (!p.description) add('P1', 'no-description', p.url, 'Нет meta description');
    if (!p.hreflang.length) {
      if (multilingual) add('P1', 'no-hreflang', p.url, 'Другие страницы сайта объявляют hreflang, а эта — нет');
    } else {
      const langs = p.hreflang.map((h) => h.lang);
      const alternates = langs.filter((l) => l !== 'x-default' && l.split('-')[0] !== p.locale);
      if (!alternates.length) {
        add('P1', 'hreflang-self-only', p.url, `hreflang перечисляет только саму страницу (${langs.join(', ')}) — связи с другими локалями нет`);
      }
      const xd = p.hreflang.find((h) => h.lang === 'x-default');
      if (xd && DEFAULT_LOCALE && !xd.href.includes(`/${DEFAULT_LOCALE}/`) && !xd.href.endsWith(`/${DEFAULT_LOCALE}`)) {
        add('P2', 'hreflang-xdefault', p.url, `x-default указывает на ${xd.href}, а локаль по умолчанию — ${DEFAULT_LOCALE}`);
      }
    }
    if (headingsBad(p)) add('P1', 'h1', p.url, `H1 на странице: ${p.headings.h1}`);
    if (looksLikeLocale(p.locale) && p.lang && p.locale !== '(root)' && p.lang.split('-')[0] !== p.locale) {
      add('P1', 'lang-mismatch', p.url, `<html lang="${p.lang}"> при локали "${p.locale}" в пути`);
    }
    for (const j of p.jsonld) if (!j.ok) add('P1', 'jsonld-broken', p.url, `JSON-LD не парсится: ${j.error}`);
    if (p.titleLength > 65) add('P2', 'title-long', p.url, `${p.titleLength} символов`);
    if (p.descriptionLength && p.descriptionLength > 165) add('P2', 'description-long', p.url, `${p.descriptionLength} символов`);
    if (!p.og.image) add('P2', 'no-og-image', p.url, 'Нет og:image');
    if (p.images.withoutAlt) add('P2', 'img-no-alt', p.url, `${p.images.withoutAlt} из ${p.images.total} <img> без атрибута alt`);

    if (p.title) { byTitle.set(p.title, [...(byTitle.get(p.title) || []), p.url]); }
    if (p.description) { byDesc.set(p.description, [...(byDesc.get(p.description) || []), p.url]); }
  }

  // Взаимность hreflang: если A объявляет B, то B обязан объявить A.
  const declared = new Map(pages.map((p) => [p.url.replace(/\/$/, ''), new Set(p.hreflang.map((h) => h.href.replace(/\/$/, '')))]));
  for (const [url, targets] of declared) {
    for (const t of targets) {
      if (t === url || !declared.has(t)) continue;
      if (!declared.get(t).has(url)) {
        add('P1', 'hreflang-not-reciprocal', url, `объявляет ${t}, но обратной ссылки там нет`);
      }
    }
  }

  for (const [title, urls] of byTitle) {
    if (urls.length > 1) add('P1', 'duplicate-title', urls[0], `${urls.length} страниц с title «${title.slice(0, 60)}»: ${urls.slice(0, 4).join(', ')}`);
  }
  for (const [desc, urls] of byDesc) {
    if (urls.length > 1) add('P2', 'duplicate-description', urls[0], `${urls.length} страниц с одинаковым description: ${urls.slice(0, 4).join(', ')}`);
  }
  return findings;
}

const headingsBad = (p) => p.headings.h1 !== 1;
const DEFAULT_LOCALE = (process.env.LOCALES || 'en').split(',')[0].trim();

const main = async () => {
  mkdirSync(REPORTS, { recursive: true });
  if (!existsSync(`${REPORTS}/crawl.json`)) {
    console.error(`[seo] нет ${REPORTS}/crawl.json — сперва npm run crawl`);
    process.exit(1);
  }
  const crawl = JSON.parse(readFileSync(`${REPORTS}/crawl.json`, 'utf8'));
  const targets = crawl.pages
    .filter((p) => p.status === 200 && /html/i.test(p.contentType || ''))
    .map((p) => p.url);

  console.log(`[seo] страниц к разбору: ${targets.length}`);
  const pages = [];
  await Promise.all(targets.map((u) => limit(async () => {
    const r = await getText(u);
    if (!r.ok || !r.body) return;
    pages.push(extract(u, r.body, r.headers?.get?.('x-robots-tag')));
    if (pages.length % 25 === 0) process.stdout.write(`[seo] ${pages.length}/${targets.length}\r`);
  })));

  const findings = audit(pages);
  const byPriority = findings.reduce((a, f) => ({ ...a, [f.priority]: (a[f.priority] || 0) + 1 }), {});
  const byRule = findings.reduce((a, f) => ({ ...a, [f.rule]: (a[f.rule] || 0) + 1 }), {});

  const out = {
    generatedAt: new Date().toISOString(),
    base: BASE,
    analyzed: pages.length,
    summary: { findings: findings.length, byPriority, byRule },
    findings,
    pages,
  };
  writeFileSync(`${REPORTS}/seo.json`, JSON.stringify(out, null, 2));
  console.log(`\n[seo] → ${REPORTS}/seo.json  (находок ${findings.length})`);
  console.table(byRule);
};

main().catch((e) => { console.error(e); process.exit(1); });
