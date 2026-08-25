/** HTTP-обёртка: пиннинг адреса, таймаут, ретраи, единый User-Agent. */
import { fetch } from 'undici';
import { pinnedDispatcher } from './pin.mjs';
import { UA, TIMEOUT } from './env.mjs';

let dispatcher = null;
async function agent() {
  if (!dispatcher) dispatcher = await pinnedDispatcher();
  return dispatcher;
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
