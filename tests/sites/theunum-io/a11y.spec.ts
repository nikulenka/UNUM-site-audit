import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { attach } from './helpers';

/**
 * Доступность: автоматический прогон axe по ключевым шаблонам.
 * Автопроверка ловит примерно треть проблем WCAG — остальное только руками,
 * поэтому провал здесь означает «точно есть», а зелёный не означает «всё хорошо».
 */
const PAGES = [
  ['главная', '/en'],
  ['новости', '/en/news'],
  ['котировки', '/en/quotes/crypto'],
  ['конвертер', '/en/tools/converter'],
  ['календарь', '/en/tools/economic-calendar'],
];

for (const [name, url] of PAGES) {
  test(`a11y: ${name} без нарушений уровня A и AA`, async ({ page }, testInfo) => {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle').catch(() => {});

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const serious = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
    await attach(testInfo, 'axe', results.violations.map((v) => ({
      id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length,
      sample: v.nodes[0]?.html?.slice(0, 160),
    })));

    expect(serious.map((v) => `${v.id} (${v.nodes.length})`), `критичные нарушения на ${url}`).toEqual([]);
  });
}
