/**
 * Проверка DNS зоны: расходятся ли ответы авторитетных NS и все ли адреса живы.
 * Проверяются все хосты, обслуживающие сайт, — апекс, www и api: страница может
 * открываться с живого адреса, а данные не приходить, потому что api резолвится
 * в мёртвый.
 *
 * Это первый шаг аудита, а не служебная утилита: расщеплённый DNS — находка
 * уровня P0 и одновременно источник адресов, на которые пиннингуются все прогоны.
 *
 * Выход: <REPORTS>/dns.json
 */
import './lib/env.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
import { Resolver } from 'node:dns/promises';
import { HOST, HOSTS, REPORTS } from './lib/env.mjs';
import { collectAddresses, probe } from './lib/pin.mjs';

const SAMPLES = Number(process.env.DNS_SAMPLES || 20);
const PUBLIC_RESOLVERS = { google: ['8.8.8.8'], cloudflare: ['1.1.1.1'], quad9: ['9.9.9.9'] };

async function distribution(host, servers, n = SAMPLES) {
  const r = new Resolver();
  if (servers) r.setServers(servers);
  const counts = {};
  let failures = 0;
  for (let i = 0; i < n; i++) {
    try {
      for (const ip of await r.resolve4(host)) counts[ip] = (counts[ip] || 0) + 1;
    } catch { failures++; }
  }
  return { counts, failures, samples: n };
}

const main = async () => {
  mkdirSync(REPORTS, { recursive: true });

  const reachability = {};
  const perHost = {};
  const aliveAll = new Set();
  const deadAll = new Set();
  const pinMap = {};

  for (const host of HOSTS) {
    const { addresses, perNs, nsNames } = await collectAddresses(host);
    const alive = [];
    const dead = [];

    for (const ip of addresses) {
      if (!(ip in reachability)) {
        reachability[ip] = { tcp443: await probe(ip, 443), tcp80: await probe(ip, 80) };
      }
      (reachability[ip].tcp443 ? alive : dead).push(ip);
    }
    alive.forEach((ip) => aliveAll.add(ip));
    dead.forEach((ip) => deadAll.add(ip));
    if (alive.length) pinMap[host] = alive[0];

    const nsAnswers = Object.values(perNs).map((v) => [...v].sort().join(',')).filter(Boolean);
    perHost[host] = { addresses, alive, dead, perNs, nsNames, nsDisagree: new Set(nsAnswers).size > 1 };

    console.log(`[dns] ${host}`);
    for (const ip of addresses) {
      const r = reachability[ip];
      console.log(`[dns]   ${ip}  443:${r.tcp443 ? 'open' : 'DEAD'}  80:${r.tcp80 ? 'open' : 'dead'}`);
    }
  }

  const resolvers = { system: await distribution(HOST, null) };
  for (const [name, servers] of Object.entries(PUBLIC_RESOLVERS)) {
    resolvers[name] = await distribution(HOST, servers, Math.ceil(SAMPLES / 2));
  }
  const sysTotal = Object.values(resolvers.system.counts).reduce((a, b) => a + b, 0) || 1;
  const sysDead = [...deadAll].reduce((a, ip) => a + (resolvers.system.counts[ip] || 0), 0);
  const deadShare = sysDead / sysTotal;

  const findings = [];
  const brokenHosts = Object.entries(perHost).filter(([, v]) => v.dead.length).map(([h]) => h);
  const disagreeing = Object.entries(perHost).filter(([, v]) => v.nsDisagree).map(([h]) => h);

  if (deadAll.size) {
    findings.push({
      priority: 'P0',
      title: 'Часть A-записей зоны не отвечает',
      detail: `Не отвечают на 443: ${[...deadAll].join(', ')}. Живые: ${[...aliveAll].join(', ')}. ` +
              `Затронуты хосты: ${brokenHosts.join(', ')}. ` +
              `По системному резолверу в мёртвый адрес уходит ${(deadShare * 100).toFixed(0)}% запросов к ${HOST}.`,
      repro: `for i in $(seq 1 20); do dig +short ${HOST} A; done | sort | uniq -c\n` +
             `nc -z -G 5 ${[...deadAll][0]} 443   # таймаут`,
      why: 'Посетитель, чей резолвер вернул неотвечающий адрес, не открывает сайт вообще. ' +
           'При TTL 300 это залипает на пять минут. Владельцу выглядит как «у меня всё работает». ' +
           (brokenHosts.some((h) => h.startsWith('api.'))
             ? 'Тот же адрес отдаётся для api-хоста: тогда страница открывается, но котировки, конвертер и календарь молча остаются пустыми.'
             : ''),
    });
  }
  if (disagreeing.length) {
    findings.push({
      priority: 'P0',
      title: 'Авторитетные NS отдают разные A-записи',
      detail: disagreeing.map((h) =>
        `${h}: ` + Object.entries(perHost[h].perNs).map(([ns, ips]) => `${ns} → ${ips.join(', ') || '(нет ответа)'}`).join('; ')).join(' | '),
      repro: (perHost[HOST].nsNames || []).map((ns) => `dig +short @${ns} ${HOST} A`).join('\n'),
      why: 'Зона рассинхронизирована между серверами имён. Какой адрес получит посетитель — лотерея, и она переигрывается каждые пять минут.',
    });
  }

  const out = {
    generatedAt: new Date().toISOString(),
    hosts: HOSTS,
    perHost,
    reachability,
    alive: [...aliveAll],
    dead: [...deadAll],
    pinMap,
    resolvers,
    deadShareSystemResolver: Number(deadShare.toFixed(3)),
    findings,
  };
  writeFileSync(`${REPORTS}/dns.json`, JSON.stringify(out, null, 2));
  console.log(`[dns] → ${REPORTS}/dns.json  (живых ${aliveAll.size}, мёртвых ${deadAll.size}, находок ${findings.length})`);
  for (const f of findings) console.log(`[dns] ${f.priority} ${f.title}`);
};

main().catch((e) => { console.error(e); process.exit(1); });
