import { test, expect } from '@playwright/test';
import { collect, attach, samplePages } from './helpers';

/**
 * Универсальный дымовой прогон — работает для любого сайта, не только UNUM.
 * Список страниц не выдуман: берётся из свежего crawl.json (см. samplePages),
 * без него проверяется только корень. Это не отменяет более глубокие
 * сайт-специфичные тесты из tests/sites/<slug>/ — они запускаются рядом,
 * если для сайта есть профиль; этот прогон ловит то, что происходит на любом
 * сайте вообще, включая те, для которых профиля ещё нет.
 */
for (const url of samplePages()) {
  test(`смоук: ${url} открывается без ошибок`, async ({ page }, testInfo) => {
    const c = collect(page);
    const res = await page.goto(url, { waitUntil: 'domcontentloaded' });

    expect(res?.status(), `HTTP-статус ${url}`).toBeLessThan(400);
    await expect(page).toHaveTitle(/.+/);

    const h1 = page.locator('h1');
    await expect(h1.first(), `на ${url} должен быть хотя бы один H1`).toBeVisible();

    await page.waitForLoadState('networkidle').catch(() => { /* фоновые сокеты могут не затихать */ });

    await attach(testInfo, 'console', c);
    expect(c.errors, `ошибки консоли на ${url}`).toEqual([]);
    expect(c.failed, `провалившиеся запросы на ${url}`).toEqual([]);
  });
}

test('несуществующая страница отдаёт 404, а не мягкую заглушку', async ({ page }) => {
  const res = await page.goto('/definitely-not-a-real-page-4f2a9c', { waitUntil: 'domcontentloaded' });
  expect(res?.status(), 'битый URL обязан отдавать 404 кодом, а не 200 с текстом «не найдено»').toBe(404);
});
