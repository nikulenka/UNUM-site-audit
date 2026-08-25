/** HTTP-обёртка: пиннинг адреса, таймаут, ретраи, единый User-Agent. */
import { fetch } from 'undici';
import { request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { lookup as systemLookup } from 'node:dns';
import { pinnedDispatcher, resolvePin } from './pin.mjs';
import { UA, TIMEOUT } from './env.mjs';

let dispatcher = null;
async function agent() {
  if (!dispatcher) dispatcher = await pinnedDispatcher();
  return dispatcher;
}

/**
 * undici (и штатный node:http/https на строгих настройках) отклоняет ответы
 * с формально невалидным, но реально существующим на проде форматированием
 * заголовков (например, «свёрнутый» через голый \n Strict-Transport-Security) —
 * curl и браузеры такое читают молча. Без этого отката такие хосты выглядят
 * как «сайт не отвечает», хотя он жив: см. edi.ctt.by в аудите ctt.by.
 * Используется только как последний ретрай — специально под конкретную
 * причину отказа (HTTPParserError), не маскирует настоящие сетевые сбои.
 */
async function insecureFallback(url, method) {
  const { map } = await resolvePin();
  const t0 = Date.now();
  const transport = new URL(url).protocol === 'https:' ? httpsRequest : httpRequest;
  const lookup = (hostname, opts, cb) => {
    const ip = map[hostname];
    if (!ip) return systemLookup(hostname, opts, cb);
    return opts?.all ? cb(null, [{ address: ip, family: 4 }]) : cb(null, ip, 4);
  };
  return new Promise((resolve) => {
    const req = transport(url, {
      method,
      insecureHTTPParser: true,
      lookup,
      timeout: TIMEOUT,
      headers: { 'user-agent': UA, 'accept-language': 'en' },
    }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const body = Buffer.concat(chunks).toString('utf8');
        resolve({
          ok: true,
          status: res.statusCode,
          finalUrl: url,
          headers: { get: (k) => res.headers[String(k).toLowerCase()] ?? null },
          res: { text: async () => body },
          ms: Date.now() - t0,
          attempts: 1,
          insecureParser: true,
        });
      });
    });
    req.on('timeout', () => req.destroy(new Error('таймаут (insecureHTTPParser)')));
    req.on('error', (e) => resolve({ ok: false, status: 0, error: String(e.message || e), ms: Date.now() - t0, attempts: 1 }));
    req.end();
  });
}

export async function request(url, { method = 'GET', redirect = 'follow', retries = 2 } = {}) {
  const d = await agent();
  let lastErr = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const t0 = Date.now();
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), TIMEOUT);
    try {
      const r = await fetch(url, {
        method,
        redirect,
        dispatcher: d,
        signal: ac.signal,
        headers: { 'user-agent': UA, 'accept-language': 'en' },
      });
      return { ok: true, status: r.status, finalUrl: r.url, headers: r.headers, res: r, ms: Date.now() - t0, attempts: attempt + 1 };
    } catch (e) {
      lastErr = e;
      if (e.cause?.name === 'HTTPParserError') {
        const fb = await insecureFallback(url, method);
        if (fb.ok) return fb;
        lastErr = new Error(fb.error);
      }
      if (attempt < retries) await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false, status: 0, error: String(lastErr?.message || lastErr), ms: 0, attempts: retries + 1 };
}

export async function getText(url, opts) {
  const r = await request(url, opts);
  if (!r.ok) return r;
  let body = '';
  try {
    body = await Promise.race([
      r.res.text(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('таймаут чтения тела ответа')), TIMEOUT)),
    ]);
  } catch (e) {
    try { r.res.body?.cancel?.(); } catch { /* сокет всё равно закрывать не критично */ }
    return { ...r, ok: false, status: 0, error: String(e.message || e) };
  }
  return { ...r, body, contentType: r.headers.get('content-type') || '' };
}

/** HEAD, с откатом на GET там, где HEAD не поддержан. */
export async function head(url) {
  let r = await request(url, { method: 'HEAD' });
  if (r.ok && (r.status === 405 || r.status === 501)) r = await request(url, { method: 'GET' });
  return r;
}
