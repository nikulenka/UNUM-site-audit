import { Page, TestInfo } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { REPORTS } from '../../scripts/lib/env.mjs';

export type Collected = { errors: string[]; failed: string[] };

/**
 * Выборка страниц для универсальных проверок (smoke, a11y): по одной странице
 * на секцию сайта, как и Lighthouse — чтобы прогон покрывал разные шаблоны,
 * а не N одинаковых новостей. Источник — свежий crawl.json; без него единственная
 * проверяемая страница — корень.
 */
export function samplePages(max = 5): string[] {
  if (!existsSync(`${REPORTS}/crawl.json`)) return ['/'];
  let crawl: any;
  try { crawl = JSON.parse(readFileSync(`${REPORTS}/crawl.json`, 'utf8')); } catch { return ['/']; }
  const ok = (crawl.pages || []).filter((p: any) => p.status === 200 && /html/i.test(p.contentType || ''));
  if (!ok.length) return ['/'];

  const picks: string[] = [];
  try { picks.push(new URL(crawl.base).pathname || '/'); } catch { picks.push('/'); }

  const seenSection = new Set<string>();
  for (const p of ok) {
    if (picks.length >= max) break;
    let path: string;
    try { path = new URL(p.url).pathname; } catch { continue; }
    if (picks.includes(path)) continue;
    const section = p.section || path.split('/').filter(Boolean)[0] || '(root)';
    if (seenSection.has(section)) continue;
    seenSection.add(section);
    picks.push(path);
  }
  return picks;
}

/**
 * Сторонние зонды, которые падают по замыслу и не являются дефектом сайта.
 * hdrc.yandex.net — проверка Яндекс.Метрики на российский корневой сертификат:
 * вне РФ всегда даёт ERR_CERT_AUTHORITY_INVALID.
 */
const EXPECTED_NOISE = /hdrc\.yandex\.net/;

/** Собирает ошибки консоли и провалившиеся запросы. Вызывать до goto. */
export function collect(page: Page): Collected {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const t = m.text();
    // Расширения и блокировщики шумят в чужой консоли — это не находка сайта.
    if (/ERR_BLOCKED_BY_CLIENT|net::ERR_BLOCKED/.test(t)) return;
    if (EXPECTED_NOISE.test(t) || EXPECTED_NOISE.test(m.location()?.url || '')) return;
    errors.push(t.slice(0, 300));
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${String(e.message).slice(0, 300)}`));
  page.on('requestfailed', (r) => {
    const f = r.failure()?.errorText || '';
    if (/ERR_ABORTED|ERR_BLOCKED_BY_CLIENT/.test(f)) return;
    if (EXPECTED_NOISE.test(r.url())) return;
    failed.push(`${f} ${r.url().slice(0, 160)}`);
  });
  return { errors, failed };
}

/** Разбор числа из UI: сайты местами форматируют числа по-разному («77 327,00»
 *  vs «77327.00»), поэтому разбираем оба варианта, а не полагаемся на локаль. */
export function parseNumber(raw: string): number | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[^\d.,\-]/g, '').trim();
  if (!cleaned) return null;
  const lastComma = cleaned.lastIndexOf(',');
  const lastDot = cleaned.lastIndexOf('.');
  let normalized: string;
  if (lastComma > lastDot) {
    normalized = cleaned.replace(/\./g, '').replace(',', '.');
  } else {
    normalized = cleaned.replace(/,/g, '');
  }
  const n = Number(normalized);
  return Number.isFinite(n) ? n : null;
}

export function relError(a: number, b: number): number {
  if (a === b) return 0;
  const scale = Math.max(Math.abs(a), Math.abs(b));
  return scale ? Math.abs(a - b) / scale : 0;
}

export async function attach(testInfo: TestInfo, name: string, body: unknown) {
  await testInfo.attach(name, { body: JSON.stringify(body, null, 2), contentType: 'application/json' });
}
