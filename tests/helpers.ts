import { Page, TestInfo } from '@playwright/test';

export const LOCALES = (process.env.LOCALES || 'en,ru,es,kk,ar').split(',').map((s) => s.trim()).filter(Boolean);
export const DEFAULT_LOCALE = LOCALES[0] || 'en';

/** Локали, которые обязаны отдавать собственный контент, а не редиректить на дефолтную. */
export const EXPECTED_SERVED = (process.env.SERVED_LOCALES || 'en,ru').split(',').map((s) => s.trim());

export type Collected = { errors: string[]; failed: string[] };

/** Собирает ошибки консоли и провалившиеся запросы. Вызывать до goto. */
export function collect(page: Page): Collected {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const t = m.text();
    // Расширения и блокировщики шумят в чужой консоли — это не находка сайта.
    if (/ERR_BLOCKED_BY_CLIENT|net::ERR_BLOCKED/.test(t)) return;
    errors.push(t.slice(0, 300));
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${String(e.message).slice(0, 300)}`));
  page.on('requestfailed', (r) => {
    const f = r.failure()?.errorText || '';
    if (/ERR_ABORTED|ERR_BLOCKED_BY_CLIENT/.test(f)) return;
    failed.push(`${f} ${r.url().slice(0, 160)}`);
  });
  return { errors, failed };
}

/**
 * Разбор числа из UI. Сайт местами отдаёт русское форматирование
 * («77 327,00») даже на английской локали, поэтому разбираем оба варианта.
 */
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

/**
 * Подписи локалей в выпадашке переключателя — родные названия, а не коды
 * (сняты разведкой: пункты меню это `.DropdownMenu-item` с текстом «🇬🇧English»,
 * «🇷🇺Русский»). Искать по коду «ru» бесполезно: в «Русский» нет латинских букв.
 */
export const LOCALE_LABEL: Record<string, RegExp> = {
  en: /English/i,
  ru: /Русский/i,
  es: /Espa(ñ|n)ol/i,
  kk: /Қаз|Kaz/i,
  ar: /العرب|Arab/i,
};
