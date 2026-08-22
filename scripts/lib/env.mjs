/** Минимальный загрузчик .env — без зависимости, значения из окружения имеют приоритет. */
import { readFileSync, existsSync } from 'node:fs';

if (existsSync('.env')) {
  for (const line of readFileSync('.env', 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (!m) continue;
    const [, k, raw] = m;
    if (process.env[k] !== undefined) continue;
    process.env[k] = raw.trim().replace(/^["']|["']$/g, '');
  }
}

export const BASE = process.env.BASE_URL || 'https://theunum.io';
export const HOST = new URL(BASE).hostname;
export const ORIGIN = new URL(BASE).origin;
export const UA = 'unum-audit/2.0 (+technical site audit)';
export const TIMEOUT = Number(process.env.CRAWL_TIMEOUT_MS || 20000);

/**
 * Хосты, которые обслуживают сайт. Расщеплённый DNS у зоны затрагивает не только
 * апекс: api.theunum.io отдаёт тот же мёртвый адрес, и тогда страница открывается,
 * но данные не приходят. Пиннинг обязан покрывать их все.
 */
const apex = HOST.replace(/^www\./, '');
export const HOSTS = [...new Set([
  apex,
  `www.${apex}`,
  `api.${apex}`,
  ...(process.env.EXTRA_HOSTS || '').split(',').map((s) => s.trim()).filter(Boolean),
])];
