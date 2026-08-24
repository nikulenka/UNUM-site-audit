import { defineConfig, devices } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';
import { BASE, HOSTS, REPORTS } from './scripts/lib/env.mjs';

/**
 * Адрес пиннингуется на уровне браузера: у сайта может быть расщеплён DNS, часть
 * A-записей не отвечает (см. scripts/dns_check.mjs). Без этого тесты падают по
 * таймауту случайным образом, и падение выглядит как флак, а не как находка.
 *
 * --host-resolver-rules понимает только Chromium, поэтому по умолчанию активен
 * chromium-проект. Firefox и WebKit включаются через CROSS_BROWSER=1 — они пойдут
 * без пиннинга, и на них возможны случайные таймауты, пока DNS не починят.
 *
 * BASE, HOSTS и REPORTS — общие с остальным тулкитом (scripts/lib/env.mjs), чтобы
 * playwright.config.ts не расходился с тем, куда фактически пишут dns_check.mjs
 * и остальные шаги.
 */

/** Карта хост → живой адрес. Пиннинг обязан покрывать и api-хост: он может
 *  резолвиться в тот же мёртвый адрес, и тогда страница открывается, а данные
 *  не приходят. */
function pinMap(): Record<string, string> {
  if (process.env.PIN_IP) return Object.fromEntries(HOSTS.map((h) => [h, process.env.PIN_IP!]));
  if (existsSync(`${REPORTS}/dns.json`)) {
    try {
      const d = JSON.parse(readFileSync(`${REPORTS}/dns.json`, 'utf8'));
      if (d.pinMap && Object.keys(d.pinMap).length) return d.pinMap;
      if (d.alive?.length) return Object.fromEntries(HOSTS.map((h) => [h, d.alive[0]]));
    } catch { /* отчёта нет или он битый — работаем без пиннинга */ }
  }
  return {};
}

const map = pinMap();
const rules = Object.entries(map).map(([h, ip]) => `MAP ${h} ${ip}`).join(', ');
const chromiumArgs = rules ? [`--host-resolver-rules=${rules}`] : [];

const crossBrowser = process.env.CROSS_BROWSER === '1';
const light = process.env.PW_LIGHT === '1';

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 20_000 },
  fullyParallel: true,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : 4,
  reporter: [
    ['list'],
    ['html', { outputFolder: process.env.PW_HTML_DIR || `${REPORTS}/${light ? 'playwright-light' : 'playwright'}`, open: 'never' }],
    ['json', { outputFile: process.env.PW_JSON_FILE || `${REPORTS}/playwright-results.json` }],
  ],
  use: {
    baseURL: BASE,
    // Лёгкий прогон (PW_LIGHT=1) — для публикации: без трейсов и видео отчёт весит
    // мегабайты вместо сотен и не содержит ссылок на невыгруженные вложения.
    // Скриншоты остаются: они маленькие и в отчёте полезны.
    trace: light ? 'off' : 'retain-on-failure',
    video: light ? 'off' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], launchOptions: { args: chromiumArgs } },
    },
    {
      // Мобильный профиль намеренно на Chromium: iPhone-дескриптор тянет WebKit,
      // а --host-resolver-rules понимает только Chromium — без пиннинга прогон
      // разваливается на расщеплённом DNS.
      name: 'mobile',
      use: { ...devices['Pixel 7'], launchOptions: { args: chromiumArgs } },
    },
    ...(crossBrowser
      ? [
          { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
          { name: 'webkit', use: { ...devices['Desktop Safari'] } },
        ]
      : []),
  ],
});
