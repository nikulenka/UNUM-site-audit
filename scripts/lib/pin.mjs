/**
 * Пиннинг адресов.
 *
 * У некоторых зон (исторически — theunum.io) рассинхронизированы авторитетные
 * NS: один отдаёт живой адрес, другой — неотвечающий, и так для каждого хоста,
 * включая api. Без пиннинга краулер, Playwright и Lighthouse падают по таймауту
 * случайным образом, а на странице это выглядит как «данные не загрузились»,
 * а не как поломка DNS.
 *
 * Порядок выбора: PIN_IP → <REPORTS>/dns.json → собственная проба.
 * Если у сайта нет расщепления, ничего не сломается: проба просто подтвердит
 * единственный адрес.
 */
import { readFileSync, existsSync } from 'node:fs';
import { Resolver } from 'node:dns/promises';
import { lookup as systemLookup } from 'node:dns';
import net from 'node:net';
import { Agent } from 'undici';
import { HOST, HOSTS, REPORTS } from './env.mjs';

export function probe(ip, port = 443, timeoutMs = 6000) {
  return new Promise((resolve) => {
    const s = net.connect({ host: ip, port });
    const done = (ok) => { s.destroy(); resolve(ok); };
    s.setTimeout(timeoutMs);
    s.once('connect', () => done(true));
    s.once('timeout', () => done(false));
    s.once('error', () => done(false));
  });
}

/** Объединение A-записей хоста: системный резолвер плюс каждый авторитетный NS зоны. */
export async function collectAddresses(host = HOST) {
  const found = new Set();
  const perNs = {};
  const sys = new Resolver();

  try {
    for (let i = 0; i < 6; i++) (await sys.resolve4(host)).forEach((ip) => found.add(ip));
  } catch { /* разберёмся по результату */ }

  const zone = host.split('.').slice(-2).join('.');
  let nsNames = [];
  try { nsNames = await sys.resolveNs(zone); } catch { /* без NS обойдёмся */ }

  for (const ns of nsNames) {
    let nsIps = [];
    try { nsIps = await sys.resolve4(ns); } catch { continue; }
    const r = new Resolver();
    r.setServers(nsIps);
    const seen = new Set();
    for (let i = 0; i < 4; i++) {
      try { (await r.resolve4(host)).forEach((ip) => { seen.add(ip); found.add(ip); }); }
      catch { /* этот NS не ответил на этой попытке */ }
    }
    perNs[ns] = [...seen];
  }
  return { host, addresses: [...found], perNs, nsNames };
}

let cached = null;

/** Живой адрес для каждого хоста: { map: {host: ip}, alive: [...], dead: [...] } */
export async function resolvePin() {
  if (cached) return cached;

  if (process.env.PIN_IP) {
    const ip = process.env.PIN_IP;
    cached = { map: Object.fromEntries(HOSTS.map((h) => [h, ip])), ip, alive: [ip], dead: [], source: 'PIN_IP' };
    return cached;
  }

  if (existsSync(`${REPORTS}/dns.json`)) {
    try {
      const d = JSON.parse(readFileSync(`${REPORTS}/dns.json`, 'utf8'));
      if (d.pinMap && Object.keys(d.pinMap).length) {
        cached = { map: d.pinMap, ip: Object.values(d.pinMap)[0], alive: d.alive || [], dead: d.dead || [], source: `${REPORTS}/dns.json` };
        return cached;
      }
    } catch { /* битый отчёт — пробуем сами */ }
  }

  const map = {};
  const alive = new Set();
  const dead = new Set();
  for (const h of HOSTS) {
    const { addresses } = await collectAddresses(h);
    for (const ip of addresses) {
      if (alive.has(ip)) { map[h] ??= ip; continue; }
      if (dead.has(ip)) continue;
      if (await probe(ip)) { alive.add(ip); map[h] ??= ip; } else { dead.add(ip); }
    }
  }
  if (!Object.keys(map).length) {
    throw new Error(`ни один адрес не отвечает на 443 для: ${HOSTS.join(', ')}`);
  }
  cached = { map, ip: map[HOST] || Object.values(map)[0], alive: [...alive], dead: [...dead], source: 'probe' };
  return cached;
}

/** undici-диспетчер: каждый известный хост направляется на свой живой адрес, SNI сохраняется. */
export async function pinnedDispatcher() {
  const { map } = await resolvePin();
  return new Agent({
    connect: {
      timeout: 15000,
      // undici зовёт lookup с { all: true } — тогда ждёт массив, иначе (address, family).
      lookup: (hostname, opts, cb) => {
        const ip = map[hostname];
        if (!ip) return systemLookup(hostname, opts, cb);
        return opts?.all ? cb(null, [{ address: ip, family: 4 }]) : cb(null, ip, 4);
      },
    },
  });
}

/** Правила для Chromium (Playwright, Lighthouse) — тот же пиннинг на уровне браузера. */
export async function chromeHostRules() {
  const { map } = await resolvePin();
  return Object.entries(map).map(([h, ip]) => `MAP ${h} ${ip}`).join(', ');
}
