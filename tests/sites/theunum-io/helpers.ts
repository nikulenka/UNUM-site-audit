/**
 * Хелперы, специфичные для theunum.io: локали, лейблы переключателя языка.
 * Общие утилиты (collect/parseNumber/relError/attach) — из tests/generic/helpers,
 * реэкспортированы отсюда, чтобы остальные файлы этого профиля не трогать.
 */
export { collect, parseNumber, relError, attach, type Collected } from '../../generic/helpers';

export const LOCALES = (process.env.LOCALES || 'en,ru,es,kk,ar,zh,ko,de').split(',').map((s) => s.trim()).filter(Boolean);
export const DEFAULT_LOCALE = LOCALES[0] || 'en';

/** Локали, которые обязаны отдавать собственный контент, а не редиректить на дефолтную. */
export const EXPECTED_SERVED = (process.env.SERVED_LOCALES || 'en,ru,es,kk,ar,zh,ko,de').split(',').map((s) => s.trim());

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
  zh: /中文|Chinese/i,
  ko: /한국어|Korean/i,
  de: /Deutsch|German/i,
};
