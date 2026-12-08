# Аудит theunum.io — 2026-12-08

Технический аудит тулкитом проекта (`npm run dns` → `crawl` → `seo` → `test:e2e` → `lh` → `report` → `index`) и выборочные контрольные проверки `curl`, сопоставленные с предыдущим аудитом от **2026-11-03/04**.

---

## Резюме для владельца

За месяц (с 03–04.11 по 08.12) команда закрыла большую часть критических технических проблем ноября: починен динамический `sitemap.xml` (14 103 URL для `en`/`ru` + объявлен `news-sitemap.xml` в `robots.txt`), убраны ошибки 500 на `/de/*`, исправлены мягкие 404, включён HTTP/2, количество CSS-файлов на странице снизилось с 75 до 3, корень `/` теперь ведёт на `/en`, ссылки Axi размечены `sponsored`, а Lighthouse Best Practices вырос с 74–78 до 100.

**Что остаётся критичным сейчас:**
1. **Таймауты (>15 с) на страницах акций, индексов и компаний** (`P0-1`): при полном обходе всех 14 103 URL sitemap (15 000 страниц с учётом ссылок) зафиксировано **355 таймаутов** (`status: 0`, в т. ч. 324 из 334 URL `/stock/*`, `/quote/*` и `/company/*` в sitemap — 97 %).
2. **25 реальных `404` (из них 5 в sitemap) и старые slug новостей без 301-редиректа** (`P0-2`): мягкий 404 убран, но 5 URL в sitemap и 20 внутренних ссылок отдают `404`, а на старые slug новостей не настроен `301`.
3. **Мобильная скорость и CLS на аналитике** (`P1-1`): LCP 5,1–11,8 с (Performance 38–50), а на статье аналитики зафиксирован CLS 0,226; статика `/flags/flags.css` всё ещё без кэша (`no-store`).
4. **Мелкие регрессии и остатки в SEO/E2E** (`P1-2`–`P1-6`): 404-ресурс в консоли на `/en/quotes/crypto`, нарушения контраста на календаре и `aria-prohibited-attr` на `/en/news`, React #418 на `/kk`, дубли title/description у бирж/брокеров/двух категорий аналитики, отсутствие `description`/`hreflang` у нового раздела `/knowledge` и отсутствие `H1` на 40 страницах `200` (в основном `/help/*`).

---

## P0 — ломает продукт или индексацию

### P0-1. Таймауты (>15 с) на `/stock/*`, `/quote/*` и `/company/*`

**Оценка:** 4–8 ч · **Источник:** `crawl.json` (15 000 страниц) + проверка `curl`

- **Что сломано:** при полном обходе 15 000 страниц зафиксировано **355 таймаутов** (`status: 0, error: "This operation was aborted"` после 3 попыток), из них **324 в sitemap** (`stock`: 213 всего / 197 в sitemap; `quote`: 130 всего / 115 в sitemap; `company`: 12 всего / 12 в sitemap). Контрольный `curl --max-time 15` подтверждает, что сервер не отдаёт ответ за 15 секунд.
- **Масштаб:** в текущем sitemap генератор отдаёт 334 URL этих разделов (`stocks`: 100+100, `indices`: 59+59, `companies`: 8+8) — **97 % из них (324 из 334)** не ответили.
- **Как воспроизвести:**
  ```bash
  curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" --max-time 15 https://theunum.io/en/stock/f
  curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" --max-time 15 https://theunum.io/en/quote/GPBSA.INDX
  curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" --max-time 15 https://theunum.io/en/company/nvidia
  ```
- **Почему важно:** поисковые роботы и пользователи получают обрыв соединения по таймауту; Google снижает краулинговый бюджет при массовых таймаутах из sitemap.

### P0-2. 25 реальных `404` (5 в sitemap) и старые slug новостей без 301-редиректа

**Оценка:** 2–4 ч · **Источник:** `crawl.json` (15 000 страниц) + проверка `curl` (продолжение ноябрьского P0-3)

- **Что сломано:**
  - **5 URL из `sitemap.xml` отдают `404`:** `/ru/konverter-kriptovalyut`, `/ru/news/topic/stock-market`, `/en/news/topic/stock-market`, `/ru/news/topic/regulation`, `/ru/news/topic/medicine`.
  - **20 внутренних ссылок вне sitemap ведут на `404`:** статьи `/help/article/*` (10 URL, у `/en/help/article/help-change-or-reset-password` также есть лишний `\r` в конце), `/en/ratings/companies` и `/ru/ratings/companies`, 5 карточек `/coin/*`, `/ru/news/kriptovalyutnyy-rynok` и `/presentations/UNUM-Media-Kit-2026.pdf`.
  - Старые русские транслит-адреса новостей (например, `/ru/news/read/ftse-100-pereshel-k-snizheniyu-iz-za-korporativnoy-otchetnosti`) отдают `404` вместо `301` на актуальный slug.
- **Как воспроизвести:**
  ```bash
  curl -s -o /dev/null -w "%{http_code}\n" https://theunum.io/ru/news/read/ftse-100-pereshel-k-snizheniyu-iz-za-korporativnoy-otchetnosti
  ```
- **Почему важно:** накопленные ссылки и исторический трафик на сменённые адреса не передаются новым URL.

---

## P1 — заметно вредит

### P1-1. Мобильный LCP 5,1–11,8 с, CLS 0,226 на аналитике и `no-store` на статике

**Оценка:** 4–8 ч · **Источник:** `lighthouse/summary.json` + `curl`

- **Что сломано:**
  - Lighthouse mobile Performance: **38–50** (улучшилось с 28–34 в ноябре, но остаётся в красной/оранжевой зоне).
  - LCP на mobile: **9,0–11,8 с** на 5 из 6 проверенных шаблонов (5,1 с на статье аналитики); TBT **580–1 000 мс**.
  - Регрессия CLS на статье аналитики (`/en/analysis/read/what-risks-does-solana-face-due-concentration-sol-forward-industries-reserves`): **0,226** (выше порога 0,1). На остальных 5 страницах CLS = `0`.
  - Статический файл `/flags/flags.css` продолжает отдаваться с `cache-control: private, no-store, no-cache, must-revalidate` и `cdn-cache-control: no-store`.
- **Как воспроизвести:** `npm run lh`; `curl -sI https://theunum.io/flags/flags.css | grep -i cache-control`.
- **Почему важно:** мобильный LCP > 4 с и CLS > 0,1 ухудшают Core Web Vitals и позиции в мобильной выдаче.

### P1-2. 404-ресурс в консоли на `/en/quotes/crypto` (регрессия)

**Оценка:** 1–2 ч · **Источник:** `playwright-results.json` (`quotes.spec.ts`)

- **Что сломано:** тесты `котировки: /en/quotes/crypto показывает данные` падают на `chromium` и `mobile` из-за ошибки в консоли браузера: `Failed to load resource: the server responded with a status of 404 (Not Found)`. В ноябре этот тест проходил.
- **Как воспроизвести:** `npx playwright test tests/sites/theunum-io/quotes.spec.ts`.
- **Почему важно:** 404 на ключевом экране котировок может означать битую иконку актива или отсутствующий эндпоинт.

### P1-3. Нарушения доступности WCAG 2 A/AA на новостях, календаре и аналитике

**Оценка:** 2–3 ч · **Источник:** `playwright-results.json` (`a11y.spec.ts`)

- **Что сломано:**
  - `/en/news` (`chromium`): `aria-prohibited-attr (1)` (сохранилось с ноября).
  - `/en/tools/economic-calendar` (`chromium`): `color-contrast (8)` (регрессия; в ноябре тест проходил).
  - `/en/analysis/read/what-risks-does-solana-face-due-concentration-sol-forward-industries-reserves` (`mobile`): `scrollable-region-focusable (1)` (новая находка в универсальном `a11y.spec.ts`).
- **Как воспроизвести:** `npx playwright test tests/sites/theunum-io/a11y.spec.ts tests/generic/a11y.spec.ts`.
- **Почему важно:** ошибки контраста и ARIA-атрибутов мешают пользователям скринридеров и снижают оценку доступности.

### P1-4. Ошибка гидратации React #418 на `/kk`

**Оценка:** 1–2 ч · **Источник:** `playwright-results.json` (`smoke.spec.ts`)

- **Что сломано:** главная `/kk` падает в `smoke.spec.ts` (desktop и mobile) с `Minified React error #418` при гидратации. При этом `kk` убрана из `sitemap.xml`, но сама страница открывается.
- **Как воспроизвести:** `npx playwright test tests/sites/theunum-io/smoke.spec.ts -g "/kk"`.
- **Почему важно:** несоответствие серверного и клиентского рендера может ломать интерактивность на казахской версии.

### P1-5. Раздел `/knowledge` и часть топиков без `description` и `hreflang`

**Оценка:** 2–3 ч · **Источник:** `seo.json`

- **Что сломано:**
  - 8 страниц без `meta description` и без `hreflang`: `/en/knowledge`, `/ru/knowledge`, `/en/knowledge/dictionary`, `/ru/knowledge/dictionary`, `/en/news/topic/prices` и др.
  - 6 страниц с `hreflang-self-only` (связь с другой локалью не указана): `/en/news/topic/perpetual-futures`, `/en/news/topic/php`, `/ru/news/topic/inflation`, `/en/commodity/cocoa`, `/ru/news/topic/jensen-huang` и др.
  - 3 русских топика (`inflation`, `jensen-huang`, `elon-musk`) указывают `x-default` на `/ru/...` вместо `en`.
- **Почему важно:** новый раздел базы знаний и топики не получают сниппет из `description` и корректную связку языковых версий.

### P1-6. Дубли `title`/`description` и страницы без `H1`

**Оценка:** 2–3 ч · **Источник:** `seo.json`, `crawl.json`

- **Что сломано:**
  - `duplicate-title` (14 случаев) и `duplicate-description` (6 случаев): две разные категории аналитики `/ru/analysis/news/tehnologii` и `/ru/analysis/news/geopolitics` имеют одинаковый `title` («Аналитика технологий, искусственного интеллекта и IT | UNUM») и `description`; у карточек бирж (`bingx`, `meteora-dlmm`), брокера `axi` и пары `usdc-cny` `title` (а у части — и `description`) на `ru` полностью совпадает с `en`.
  - Отсутствует `H1` на **40 страницах со статусом `200`** (в основном раздел `/help/*`, включая `/en/help/help-analytics-news`, `/ru/help/help-analytics-news`, `/ru/help/help-contact-support`, `/ru/help/help-charts` и др.).
- **Почему важно:** у категории геополитики неверный заголовок от технологий; англоязычные метаданные на `ru`-страницах снижают релевантность в русскоязычной выдаче.

---

## P2 — гигиена

- **Битые внешние ссылки (132 из 728 в `crawl.json`, `sameSite: 0`):** ссылки на источники в карточках сырья, новостях и аналитике (в т. ч. `opec.org`, `iea.org`, `eia.gov`, `lme.com`, `gov.curve.finance`) отдают 403/404/503 или таймаут при проверке ботом (часть может быть антибот-защитой, но `404` вроде `iea.org` стоит перепроверить).
- **Длинные `title` (6 страниц, 68–88 символов):** `/ru/news` (88), `/ru/news/read/tolko-8percent-...` (74), `/ru/news/read/vosstanovlenie-shiba-inu-...` (73), `/en/analysis/news` (72), `/en/ratings/exchanges` (68).
- **Canonical на корень и алиасы монет (6 случаев):** `/` имеет canonical на `/en` (и `hreflang` на `/en` без обратной ссылки на `/`); короткие тикеры `/ru/coin/btc`, `/en/coin/eth`, `/ru/coin/eth`, `/en/coin/usdt` канонизируются на полные названия (`/coin/bitcoin` и т. д. — это корректно, но сами алиасы лучше не светить во внутренних ссылках).

---

## Сравнение с предыдущим отчётом (03–04.11 → 08.12)

| Показатель / проблема | 03–04 ноября 2026 | 08 декабря 2026 | Динамика |
|---|---|---|---|
| **DNS (расщепление)** | Живой `79.132.142.7`, 0 находок | Живой `79.132.142.7`, 0 находок | Стабильно |
| **Sitemap** | Статика августа: 21 файл, 6 126 URL, 5 локалей; генератор 500; `news-sitemap.xml` не объявлен | Динамика Express: 35 файлов, 14 103 URL (`en`/`ru` + `news-sitemap` 181); объявлен в `robots.txt` | **Исправлено** |
| **Битые URL в обходе** | 147 из 500 (29,4 %) | 380 из 15 000 (2,5 %): 355 таймаутов `stock`/`quote`/`company` + 25 `404` (5 в sitemap) | Лучше по доле, но **новый блокер таймаутов** |
| **Ошибки 500 на `/de/*`** | 7 из 7 юр. страниц `/de` отдавали 500 | `/de` и `/de/privacy-policy` отдают 200 | **Исправлено** |
| **Мягкие 404 (200 вместо 404)** | 200 с телом «404» на `/news/read/*` и др. | Несуществующие URL отдают честный 404 (но старые slug без 301) | **Частично исправлено** |
| **Корень `/` без `Accept-Language`** | 308 → `/ru` | 308 → `/en` | **Исправлено** |
| **Протокол и CSS** | HTTP/1.1; 75 `<link rel="stylesheet">` на `/en` (107 всего) | HTTP/2; 3 `<link rel="stylesheet">` на `/en` | **Исправлено** |
| **Партнёрские ссылки Axi** | 11 из 12 без `rel="sponsored"` на `/en/quotes/crypto` | 0 без `rel="sponsored"` | **Исправлено** |
| **Прокладки `/quotes/{X}`** | 200 с `<meta refresh>` | 308-редирект | **Исправлено** |
| **SEO-снимок (находки)** | 900 находок на 353 страницах | 62 находки на 166 страницах | **Сильное улучшение** |
| **Playwright E2E (108 тестов)** | 93 прошло, 14 упало, 1 пропущен | 100 прошло, 7 упало, 1 пропущен (починены `i18n` EN и `a11y` котировок) | **Улучшение** (но 2 регрессии: 404 в `/en/quotes/crypto` и контраст календаря) |
| **Lighthouse Mobile Perf / BP** | Perf 28–34; Best Practices 74–78 | Perf 38–50; Best Practices **100** | **Улучшение** (LCP всё ещё 5,1–11,8 с) |
| **Кэш `/flags/flags.css`** | `private, no-store` | `private, no-store` | Без изменений |
| **React #418 на `/kk`** | Падает в smoke | Падает в smoke | Без изменений |

---

## Что проверить руками

1. **Причину таймаутов >15 с на `/stock/*`, `/quote/*`, `/company/*`:** проверить логи бэкенда/API (`api.theunum.io`) при SSR-запросе этих карточек.
2. **Данные Google Search Console и GA4:** проверить динамику проиндексированных страниц (в ноябре было 250) и ошибок 5xx/404 после выката нового sitemap.
3. **E-E-A-T и контент (в автопрогоне не проверялись):** биографии авторов, методика рейтинга брокеров (`/en/methodology`), предупреждения о рисках в обзорах брокеров, политика раскрытия партнёрств, наличие переведённых версий для `es/kk/ar/zh/ko/de` (убраны из sitemap, но URL `/de` отдаёт 200).
4. **Конвертер и калькулятор на реальном вводе:** автотесты конвертера прошли полностью, но UI-обрезку результата `#crypto-to` на узких экранах стоит проконтролировать визуально.

---

## Покрытие

- **Тулкит (08.12):** `dns` (`79.132.142.7`, без расщепления); `crawl` (**15 000 URL**: все 14 103 из 35 файлов sitemap + 897 по внутренним ссылкам, 728 внешних ссылок); `seo` (166 страниц); `test:e2e` (108 тестов Playwright: `chromium` + `mobile`, 100 passed, 7 failed, 1 skipped); `lighthouse` (6 страниц в профиле `mobile`); `report` (`audit.xlsx`) и `index` (`index.html`).
- **Не прогонялось в этом заходе:** полный SEO-снимок на 15 000 страниц (`seo` снят на выборке 166 страниц), плагин `claude-seo`, desktop-профиль Lighthouse, выгрузки GSC/GA4/Метрики.
