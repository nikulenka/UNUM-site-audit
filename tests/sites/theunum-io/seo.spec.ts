import { test, expect } from '@playwright/test';
import { DEFAULT_LOCALE } from './helpers';

/**
 * То, что нельзя проверить по сырому HTML: расходится ли серверная разметка
 * с тем, что получается после гидратации. Если метаданные или контент
 * дорисовываются на клиенте, краулер поисковика их не увидит.
 */
const PAGES = [`/${DEFAULT_LOCALE}`, `/${DEFAULT_LOCALE}/news`, `/${DEFAULT_LOCALE}/quotes/crypto`];

for (const url of PAGES) {
  test(`SSR: ${url} отдаёт title и контент до гидратации`, async ({ page, request }) => {
    const raw = await request.get(url);
    expect(raw.status()).toBeLessThan(400);
    const html = await raw.text();
    const serverTitle = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() || '';

    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle').catch(() => {});
    const clientTitle = (await page.title()).trim();

    expect(serverTitle, `в серверном HTML ${url} нет <title>`).not.toBe('');
    expect(serverTitle, `title после гидратации («${clientTitle}») отличается от серверного («${serverTitle}»)`).toBe(clientTitle);

    const serverH1 = /<h1[\s>]/i.test(html);
    expect(serverH1, `H1 на ${url} появляется только после гидратации — краулер его не увидит`).toBeTruthy();
  });
}

test('навигация присутствует в серверной разметке', async ({ request }) => {
  const raw = await request.get(`/${DEFAULT_LOCALE}`);
  const html = await raw.text();
  const internalLinks = [...html.matchAll(/href="(\/[a-z]{2}\/[^"]*)"/g)].map((m) => m[1]);
  const unique = [...new Set(internalLinks)];
  expect(unique.length, 'в серверном HTML главной почти нет внутренних ссылок — навигация рисуется на клиенте, краулер не обойдёт сайт по ссылкам').toBeGreaterThan(10);
});
