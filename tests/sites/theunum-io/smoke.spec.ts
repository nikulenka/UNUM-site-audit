import { test, expect } from '@playwright/test';
import { LOCALES, collect, attach } from './helpers';

/**
 * Базовая проверка: каждая локаль открывается, отдаёт заголовок и единственный H1,
 * не сыплет ошибками в консоль и не оставляет провалившихся запросов.
 */
for (const loc of LOCALES) {
  test(`смоук: /${loc} открывается без ошибок`, async ({ page }, testInfo) => {
    const c = collect(page);
    const res = await page.goto(`/${loc}`, { waitUntil: 'domcontentloaded' });

    expect(res?.status(), `HTTP-статус /${loc}`).toBeLessThan(400);
    await expect(page).toHaveTitle(/.+/);

    const h1 = page.locator('h1');
    await expect(h1.first(), `на /${loc} должен быть H1`).toBeVisible();
    expect(await h1.count(), `ровно один H1 на /${loc}`).toBe(1);

    await page.waitForLoadState('networkidle').catch(() => { /* фоновые сокеты могут не затихать */ });

    await attach(testInfo, 'console', c);
    expect(c.errors, `ошибки консоли на /${loc}`).toEqual([]);
    expect(c.failed, `провалившиеся запросы на /${loc}`).toEqual([]);
  });
}

test('корень отдаёт редирект на локаль по умолчанию', async ({ page }) => {
  const res = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(res?.status()).toBeLessThan(400);
  expect(page.url(), 'корень должен уводить на префикс локали').toMatch(/\/[a-z]{2}(\/|$)/);
});

test('несуществующая страница отдаёт 404, а не мягкую заглушку', async ({ page }) => {
  const res = await page.goto('/en/definitely-not-a-real-page-4f2a9c', { waitUntil: 'domcontentloaded' });
  expect(res?.status(), 'битый URL обязан отдавать 404 кодом, а не 200 с текстом «не найдено»').toBe(404);
});
