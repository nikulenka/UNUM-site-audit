import { test, expect } from '@playwright/test';
import { LOCALES, EXPECTED_SERVED, DEFAULT_LOCALE, LOCALE_LABEL } from './helpers';

/**
 * Мультиязычность. Сайт объявляет пять локалей в sitemap, но часть из них
 * молча уводит на локаль по умолчанию — это и проверяем, а не «страница открылась».
 */
for (const loc of LOCALES) {
  test(`i18n: /${loc} отдаёт свою локаль, а не подменяет её на ${DEFAULT_LOCALE}`, async ({ page }) => {
    await page.goto(`/${loc}`, { waitUntil: 'domcontentloaded' });
    const finalLocale = new URL(page.url()).pathname.split('/')[1];

    if (EXPECTED_SERVED.includes(loc)) {
      expect(finalLocale, `/${loc} не должна редиректить`).toBe(loc);
      const lang = await page.locator('html').getAttribute('lang');
      expect(lang?.split('-')[0], '<html lang> обязан совпадать с локалью в пути').toBe(loc);
    } else {
      // Локаль заявлена в sitemap — она обязана либо работать, либо не быть заявленной.
      expect(finalLocale, `/${loc} заявлена в sitemap, но уводит на /${finalLocale}`).toBe(loc);
    }
  });
}

test('hreflang связывает локали взаимно', async ({ page }) => {
  await page.goto(`/${DEFAULT_LOCALE}`, { waitUntil: 'domcontentloaded' });
  const links = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) =>
    els.map((e) => ({ lang: e.getAttribute('hreflang'), href: e.getAttribute('href') })),
  );
  expect(links.length, 'на мультиязычном сайте главная обязана объявлять альтернативные локали').toBeGreaterThan(1);

  const langs = links.map((l) => l.lang);
  expect(langs, 'нужен x-default').toContain('x-default');
  for (const loc of EXPECTED_SERVED) {
    expect(langs.some((l) => l?.split('-')[0] === loc), `нет hreflang для «${loc}»`).toBeTruthy();
  }
});

test('переключатель языка ведёт на ту же страницу в другой локали', async ({ page }, testInfo) => {
  // На узком экране переключатель спрятан за бургер-меню — это отдельный сценарий,
  // а не та же проверка. Здесь проверяем десктопный путь.
  test.skip(testInfo.project.name === 'mobile', 'мобильный переключатель живёт в бургер-меню');

  await page.goto(`/${DEFAULT_LOCALE}/news`, { waitUntil: 'domcontentloaded' });
  // Ждём гидратацию: до неё кнопка есть в разметке, но обработчик ещё не навешен.
  await page.waitForLoadState('networkidle').catch(() => {});

  // Переключателей в разметке может быть два — десктопный и мобильный; кликать нужно видимый.
  // С редизайна шапки (2026-11) триггер — `button.LanguageSwitcher` (aria-haspopup=menu),
  // раньше был `.LanguageSwitcher-trigger`; оба сняты разведкой с живого DOM.
  const trigger = page.locator('button.LanguageSwitcher, .LanguageSwitcher-trigger').filter({ visible: true }).first();
  await expect(trigger, 'переключатель языка должен быть на странице').toBeVisible();

  const menu = page.locator('.DropdownMenu-item').first();
  await expect(async () => {
    await trigger.click();
    await expect(menu).toBeVisible({ timeout: 3000 });
  }, 'выпадашка языков должна раскрываться по клику').toPass({ timeout: 30000 });

  const other = EXPECTED_SERVED.find((l) => l !== DEFAULT_LOCALE) || 'ru';
  const label = LOCALE_LABEL[other] || new RegExp(other, 'i');
  const option = page.getByRole('menuitem', { name: label })
    .or(page.locator('.DropdownMenu-item').filter({ hasText: label }))
    .first();
  await expect(option, `в выпадашке нет пункта для локали «${other}»`).toBeVisible();
  await option.click();
  await page.waitForURL(new RegExp(`/${other}(/|$)`), { timeout: 20000 });

  expect(new URL(page.url()).pathname, 'переключение языка не должно выбрасывать на главную').toContain('/news');
});

test('на английской локали нет русских подписей и русского формата чисел', async ({ page }) => {
  await page.goto('/en/tools/converter', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle').catch(() => {});

  const placeholders = await page.locator('input').evaluateAll((els) =>
    els.map((e) => (e as HTMLInputElement).placeholder).filter(Boolean),
  );
  for (const p of placeholders) {
    expect(p, `плейсхолдер «${p}» на английской странице написан кириллицей`).not.toMatch(/[А-Яа-яЁё]/);
  }

  const body = await page.locator('body').innerText();
  const cyrillic = body.match(/[А-Яа-яЁё]{4,}/g) || [];
  expect(cyrillic.slice(0, 10), 'на /en не должно быть кириллических слов').toEqual([]);
});
