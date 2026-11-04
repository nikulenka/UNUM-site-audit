# SEO-аудит theunum.io плагином claude-seo — 2026-11-03

Отдельный SEO-аудит по методологии плагина [claude-seo v2.5.0](https://github.com/AgriciDaniel/claude-seo) (AgriciDaniel, MIT): оркестратор `seo-audit`, шесть параллельных специалистов по его описаниям агентов и навыков, синтез по 10-принципной схеме плагина PERCEIVE → ANALYZE → VALIDATE → ACT. Все утверждения, на которых держатся выводы High и выше, перепроверены живыми запросами после того, как специалисты сдали отчёты (см. «Методика и покрытие»). Подробности по каждой категории — в [findings/](findings/technical.md), исходный план плагина — [ACTION-PLAN.md](ACTION-PLAN.md), структурированные данные — [audit-data.json](audit-data.json).

**Сводный аудит** — [../AUDIT.md](../AUDIT.md): этот отчёт, технический аудит тулкита того же дня и документы команды с данными Search Console, сведённые в один список без дублей, с планом для разработчика [../TASKS.md](../TASKS.md). Ниже, в разделе «Связь с техническим аудитом тулкита», сказано, что плагин подтвердил, что нашёл нового и что пришлось исправить в тулките.

## Резюме

**SEO Health Score: 54/100.** Тип сайта — финансовое медиа (новости, аналитика) с рыночными инструментами (котировки, конвертер, календарь, рейтинги брокеров и бирж). Это YMYL-тематика: планка доверия у Google для неё выше обычной.

| Категория (вес плагина) | Оценка | Вклад |
|---|---|---|
| Technical SEO (22 %) | 78 | 17,2 |
| Content Quality (23 %) | 40 | 9,2 |
| On-Page SEO (20 %) | 45 | 9,0 |
| Schema / Structured Data (10 %) | 58 | 5,8 |
| Performance, CWV (10 %) | 40 | 4,0 |
| AI Search Readiness (10 %) | 65 | 6,5 |
| Images (5 %) | 55 | 2,8 |
| **Итого** | | **54** |

Вне Health Score (по правилам плагина считаются отдельно): **SXO Gap Score 53/100**, **Visual & Mobile 80/100**, **Backlinks — не оценивается** (нет ключей Moz/Bing/DataForSEO; плагин запрещает ставить балл по одному Common Crawl).

Technical SEO = среднее 10 подкатегорий: 8 от технического специалиста (Crawlability 88, Indexability 73, Security 88, URL Structure 86, Mobile 98, CWV-признаки 82, Structured Data 94, JS Rendering 92) плюс Sitemap 35 и International/hreflang 45 от специалиста по sitemap. Без последних двух техника получила бы 88 — формула «доля пройденных проверок» размывает одиночный дефект с наибольшим влиянием (sitemap), поэтому он вынесен первым в план вне зависимости от балла.

### Топ-5 проблем

1. **Sitemap откатился на август и сломан у генератора.** `sitemap.xml` и 20 вложенных файлов отдаёт nginx как статику от 26–28.08 (`Last-Modified: 02 Nov 2026 12:44:35 GMT`, `Accept-Ranges`), она перекрывает живой генератор. В статике 996 из 6 126 URL нерабочие (16,3 %), в ней 4 921 из 26 797 живых URL (18,4 %) и ни одного `zh/ko/de`. При этом индексный маршрут самого генератора отдаёт `500 DATABASE_ERROR` (`/Sitemap.xml` с заглавной S обходит статику) — простое удаление статики заменит устаревший sitemap ошибкой. → [sitemap-hreflang.md](findings/sitemap-hreflang.md) S1–S4, [technical.md](findings/technical.md) T-01, T-04.
2. **Нераскрытая реклама и партнёрские ссылки на YMYL-сайте.** 11 из 12 ссылок на `go.theunum.io/tpgltbyy` (302 на `axi-solaris.com…affid=44272`) на `/en/quotes/crypto` — без `rel="sponsored"`; в 5 из 47 статей аналитики — партнёрская ссылка Axi без пометки «реклама»; в рейтинге брокеров Axi с плашкой «TRUSTED PARTNER» стоит первым с оценкой 8.7 выше Pepperstone (9.2) и IC Markets (9.0), методики нет. Это одновременно риск по политике Google о ссылочном спаме и прямой удар по Trust в E-E-A-T. → [content.md](findings/content.md), [backlinks.md](findings/backlinks.md), [sxo.md](findings/sxo.md).
3. **Локали `zh/ko/de` не готовы, `de` частично сломана.** Все 7 юридических страниц и «О нас» на `de` отдают HTTP 500. Статические страницы `zh/ko/de` (59 из 59) — title «UNUM», без description и hreflang; на `es/kk/ar` title статических страниц английские. Юридические страницы `es/kk/ar/zh/ko` — английский текст под чужим `lang` (сходство с en 0,98–1,00). → [sitemap-hreflang.md](findings/sitemap-hreflang.md) H1–H4, [onpage.md](findings/onpage.md).
4. **Противоречивые сигналы hreflang и «мягкие 404».** Заголовок HTTP `Link` объявляет hreflang со slug текущей страницы для всех 8 локалей (в HTML slug'и правильные), поэтому 6–7 из 8 целей в заголовке — страницы «404» с кодом 200. `/news/read`, `/analysis/read`, `/quote`, `/commodity` с несуществующим slug отвечают 200; часть таких страниц на `de` даже `index, follow`. x-default и корень ведут на `/ru`, хотя решено «по умолчанию en». → [technical.md](findings/technical.md) T-02, T-03, T-06.
5. **Скорость: HTTP/1.1, 49–84 блокирующих CSS, LCP — рекламный баннер.** Сайт отдаётся только по HTTP/1.1 (ALPN без h2) при 166–297 запросах на страницу; `flags.css` и `cryptofont.*` — `no-store`; LCP-элемент на всех шаблонах — рекламный скин `ServedBanner-img` с `fetchpriority="low"` с публичного `pub-…r2.dev`. Lighthouse mobile 33–38, desktop 58–65; полевых данных CrUX получить не удалось. → [performance.md](findings/performance.md).

### Топ-5 быстрых побед

1. `rel="sponsored"` на все ссылки `go.theunum.io` и подпись «Реклама» у партнёрских блоков — ~1 ч, снимает риск санкций за ссылки.
2. Включить HTTP/2 в nginx и `Cache-Control: public, max-age=31536000, immutable` для `/flags/*` и `/fonts/*` — ~1 ч, основной выигрыш по FCP.
3. Убрать hreflang из HTTP-заголовка `Link` (или строить его тем же кодом, что HTML) — ~1 ч.
4. Title статей не обрезать по символам посреди слова (82 % новостей, напр. «Apple Increases Revenue but Loses Margin: What’s the | UNUM») — ~1 ч.
5. `datePublished` и `image` в `NewsArticle` русской аналитики (нет у 6 из 8 и 3 из 8 свежих) — ~1 ч; `ru` — локаль, на которую попадает Googlebot.

---

## Technical SEO — 78

Полный отчёт: [findings/technical.md](findings/technical.md) (111 URL на 8 локалях, ~60 проб, сравнение raw/rendered на 12 страницах), [findings/sitemap-hreflang.md](findings/sitemap-hreflang.md) (~4 300 GET).

**Работает:** SSR отдаёт title, canonical, robots, hreflang, H1 и JSON-LD без JS (raw == rendered на 12 из 12 страниц); canonical самоссылающийся (~100 страниц), параметры и слэш канонизируются; у `/coin`, `/stock`, `/currency` несуществующий URL — честный 404; HTTPS с 301, TLS 1.3/1.2, mixed content нет; cloaking по UA нет; HTML для Googlebot Smartphone и десктопа идентичен; все 102 файла sitemap — валидный XML; `<html lang>` и `dir` верны на 8 локалях; взаимность hreflang у новостей, аналитики и тем — 100 % (2 486 и 4 633 связи).

**Главное:**
- **High — sitemap** (см. топ-1). Плюс глубина: в HTML списков только 10 ссылок, «Show more» — `<button>` без href, а `?page=` закрыт в robots.txt, так что без sitemap глубокие страницы по ссылкам не находятся.
- **High — `/de` юридические страницы и «О нас» отдают 500** (7 из 7, повторено). `curl -s -o /dev/null -w '%{http_code}' -H 'Accept-Language: en' https://theunum.io/de/privacy-policy` → `500`.
- **High — дыры в кластерах hreflang:** у криптопар hreflang нет ни на одной из 112 страниц, у брокеров нет у 78 из 112, у бирж en-версия вне кластера; на `de` 12 из 46 аналитик — целевые страницы hreflang с телом «404» и `index, follow`.
- **Medium — hreflang в заголовке `Link` расходится с HTML** (см. топ-4); **«мягкие 404»**; **корень `/` — 308 по `Accept-Language` без `Vary`**, Googlebot всегда уходит на `/ru`; **нет HSTS** ни на одном из 65 HTML-ответов; **две «поколения» метаданных** — часть шаблонов (биржи 9 из 9, пары 5 из 5, часть тем) отдаёт урезанный head без hreflang и JSON-LD страницы.
- **Medium — живой генератор тоже кладёт в карту проблемные URL:** 63 × `/quotes/{тикер}` (noindex + meta refresh + canonical на другой адрес), 7 из 79 категорий аналитики — 308; lastmod не отражает изменений (у всех 231 монеты en одна дата 2026-10-08).
- **Low:** нет `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`; именованные группы Googlebot/Yandex в robots.txt не наследуют запреты из `*`; `?page=` одновременно закрыт в robots, `noindex` и с canonical на первую страницу; 33–45 % URL длиннее 100 символов.

## Content Quality — 40

Полный отчёт: [findings/content.md](findings/content.md). Выборка (en): 19 новостей, все 47 живых статей аналитики, 44 шаблонные страницы, 11 страниц доверия, 3 статьи в 2–8 локалях. E-E-A-T 36/100 («Weak»): Experience 7/20, Expertise 9/25, Authoritativeness 7/25, Trust 13/30; AI Citation Readiness 50/100.

**Работает:** аналитика сильная — медиана 2 615 слов, первоисточники в 38 из 47 статей, «воды» и ИИ-штампов нет; подпись автора и даты у всех текущих материалов; на юридических страницах — юрлицо Unum Innovations FZCO, лицензия IFZA 40871, адрес; 10 из 14 товаров с уникальным текстом на 2–5 тыс. слов.

**Главное:**
- **High — нераскрытая реклама** (см. топ-2); дисклеймера нет в 9 из 47 статей аналитики; обещанной в Disclaimer и Terms «Advertising and Partnerships Policy» нет (адреса — 404).
- **High — автоссылки ведут не туда:** «Apple» в английской статье → `/ru/coin/apple-2` (мем-токен, title «Apple | UNUM», капитализация 17.44K), «Oracle» → `/ru/coin/oracle-4`; на `/en/stock/rtx` (Raytheon) — новость про Nvidia RTX 5080.
- **High — массовые шаблонные страницы:** текст `/coin/*` совпадает на 86–96 %, у `/stock/*` до 100 %; уникальной части у карточек монет 26–33 %, акций 18–24 %, валютных пар 13–20 % (порог плагина — 30 %); в индексе мем-токены `/en/coin/memory`, `company`, `claude`; полные дубли `bnb` = `binancecoin`, `xrp` = `ripple`; на `de` страницы монет и акций почти пустые (медиана 120 и 66 слов против 712 и 552 на en).
- **Medium:** авторы без биографий, страница автора «Жека» при подписи «Evgenia Sliv», старые новости подписаны «Editor»; в 19 из 19 новостей нет ни одной внешней ссылки на источник; нет редакционной политики и методики рейтингов (`/en/methodology` уводит на логин), `/en/contacts` — 404; признаки непроверенного машинного перевода (5 локалей публикуются за 11 с; «12-kubitus», теги транслитом «Vzlom», «Frs»; в title сырья «Zitate», «Дәйексөздер» — дословно «цитаты»); в description 6 товаров — служебные заметки разработчиков («Provider methodology must be displayed with the quote.»); рейтинги бирж при пустых данных (binance-us 3.4/10 при полях «—»).

## On-Page SEO — 45

Полный отчёт: [findings/onpage.md](findings/onpage.md).

**Работает:** один H1 и самоссылающийся canonical на проверенных страницах; анкоры без пустых и общих; Lighthouse SEO 100; лучшие шаблоны — статьи аналитики и `ru`-страницы с полными метаданными.

**Главное:**
- **High — метаданные статических страниц не локализованы** (см. топ-3).
- **High — title статей обрезан на полуслове у 106 из 129 новостей (82 %)**, например «BCG Institute: By 2030, the AI ecosystem will | UNUM» при H1 «…will require $2.6 trillion in annual spending».
- **High — `/stock/*`:** title, description и H1 — только тикер («API | UNUM», H1 «API»), новости подбираются по строке тикера (у «API» — новости про OpenAI API).
- **Medium:** короткие title/description у coin, brokers (42 из 42), exchanges, topic, tools; description валютных пар склеен — «exchange rate: 0.893304.0.893304–0.897399.» (en, ru, zh; на de верно); у пар 8 знаков в цене; H1 товаров — биржевой код («ALI», «KC», «NG»); ссылки из EN-статей ведут на `/ru/` (в аналитике en — 89 внутренних ссылок, все на `/ru/`), у новостей нет блока связанных материалов.

## Schema / Structured Data — 58

Полный отчёт: [findings/schema.md](findings/schema.md) — там же готовый JSON-LD для главной (Organization + WebSite), статьи (NewsArticle + BreadcrumbList), монеты и страницы автора (ProfilePage).

**Работает:** JSON-LD серверный, raw == rendered, 216 блоков без ошибок разбора; EN NewsArticle полный (12 из 12 свежих); BreadcrumbList на 44 из 48 EN-страниц.

**Главное:**
- **High — в `NewsArticle` русской аналитики нет `datePublished`** (6 из 8 свежих; перепроверено: 3 из 5) и `image` (3 из 8).
- **Medium:** два конфликтующих `WebSite` на главной («The UNUM» и «UNUM — Financial…»), `WebSite` на каждой странице, нет `og:site_name`; нет самостоятельной `Organization` (publisher «TheUnum» без logo и sameAs, `/logo.png` — белый знак на прозрачном фоне); `Person` автора называется «Жека», а в статье — «Evgenia Sliv»; `FinancialService.url` у брокеров — `/en/brokers/etoro` → 404 (42 из 42); пары, биржи, blog, support несут только `WebSite`, хотя хлебные крошки на странице есть; нет `inLanguage`.
- **Не рекомендуется** (по quality gates плагина и документации Google): HowTo; новый FAQPage ради выдачи (FAQ rich results для всех сайтов убраны 07.05.2026; существующий FAQPage на `/currency/*` — Info); `AggregateRating` у брокеров (рейтинг редакционный, а Google требует оценки пользователей).

## Performance (CWV) — 40

Полный отчёт: [findings/performance.md](findings/performance.md). **Полевых данных нет:** PageSpeed Insights без ключа вернул 429 с `quota_limit_value: "0"`, CrUX API требует ключ. Все цифры — lab: локальный Lighthouse 12.8.2 (в PSI — 13.x), медианы 3 прогонов.

| URL | Perf mobile / desktop | LCP mobile / desktop, мс | TBT mobile / desktop, мс | CLS mobile / desktop |
|---|---|---|---|---|
| /en | 37 / 58 | 10 788 / 4 644 | 832 / 66 | 0 / 0,001 |
| /en/coin/bitcoin | 35 / 65 | 7 793 / 2 985 | 916 / 37 | 0,07 / 0,072 |
| /en/news/read/china-warns-ai-market-overheating-risks | 35 / 59 | 9 254 / 4 284 | 906 / 90 | 0,0004 / 0,001 |
| /en/tools/converter | 35 / 64 | 7 678 / 3 156 | 1 231 / 52 | 0,041 / 0,023 |
| /en/currency/usd-eur | 34 / 62 | 8 618 / 3 465 | 1 052 / 41 | 0,0001 / 0,021 |

**Работает:** `/_next/static/*` — `public, max-age=31536000, immutable`; gzip; скрипты `async`; DOM 554–1 155 элементов; TTFB медиана 363 мс.

**Главное:** **High** — только HTTP/1.1 (ALPN без h2) при 166–297 запросах; LCP — рекламный скин с `fetchpriority="low"`, скачиваются оба варианта темы, хост `r2.dev`; тяжёлый JS на mobile (TBT 594–1 697 мс, main-thread 7,2–9,1 с, `react-dom` 3,4–4,5 с scripting); 49–84 render-blocking CSS (на `/en` — 75), Lighthouse оценивает экономию 2,6–4,4 с на mobile. **Medium** — HTML `no-store` (нет bfcache и CDN-кэша); `flags.css` (200 897 Б) и `cryptofont.css` (94 171 Б) — `no-store`; GTM, Meta Pixel, Метрика блокируют main-thread на 313–604 мс; нерезайзнутые картинки (0,8–2,2 МиБ экономии); CLS на `/en/coin/bitcoin` в Chromium mobile 0,132 (lab, 3 из 3 прогонов).

## Images — 55

Полный отчёт: [findings/images.md](findings/images.md).

**Работает:** WebP; hero статьи через `<picture>`, `eager` и `fetchpriority="high"`; у всех 879 `<img>` есть атрибут `alt` (пустой — у декоративных, это правильно); `og:image:width/height` совпадают с реальными размерами (18 из 18).

**Главное:** **High** — все медиа (обложки, баннеры, `og:image` у 110 из 129 статей, `image` в JSON-LD) раздаются с публичного `pub-54bb….r2.dev`, который Cloudflare описывает как rate-limited адрес для разработки, без кэша и WAF. **Medium** — у 241 из 353 страниц `og:image` = `/logo.png` (954×348, белый знак на прозрачном фоне, заявлено 1200×630, `no-store`); обложки для Discover малы — ≥1200 px только 4 из 18; в robots meta нет `max-image-preview:large`; миниатюры грузят `large.webp` 1200×675 в слоты 109–436 px без `srcset`; у содержательных иллюстраций в статьях и на товарах `alt=""`.

## AI Search Readiness — 65

Полный отчёт: [findings/geo.md](findings/geo.md). Балл = 0,75 × GEO 58 + 0,25 × agentic 85 — эвристика плагина, не данные Google. Lighthouse Agentic Browsing X/N не получен (PSI 429, в локальном Lighthouse 12.8 этой категории нет); Agent-UX — 100/100 на 4 страницах.

**Работает:** robots.txt пускает поисковых, обучающих и пользовательских AI-ботов; сервер не режет по UA (8 AI-UA на `/en` и 10 на статье — 200 и тот же HTML; проверены строки UA, не настоящие боты по IP); контент в SSR (723 слова на `/en`); `llms.txt` корректен, все 20 ссылок — 200; аналитика с вопросительными H2, таблицами и ссылками на первоисточники.

**Главное:** **High** — страница автора не раскрывает экспертизу, имя расходится (см. Schema). **Medium** — бренд в разметке записан четырьмя способами («The UNUM», «TheUnum», «UNUM», «Theunum»), нет `Organization` с logo, юрлицом и sameAs; имя совпадает с Unum Group (Wikidata Q143435) — без явной сущности ИИ-системам трудно отличить бренд; в новостях источники названы, но не связаны ссылками, подзаголовки — `<p><strong>` вместо `h2` (9 из 10); внешних сигналов бренда почти нет (Wikidata/Wikipedia — 0; Telegram ~4,5 тыс. на каждом из двух каналов, YouTube 169 и 22). **Info** — `llms.txt` Google игнорирует, это не фактор ранжирования; нет Content-Signal, Markdown-версий, WebMCP — это возможности, а не дефекты.

---

## Вне Health Score

### Sitemap & International SEO — 41

[findings/sitemap-hreflang.md](findings/sitemap-hreflang.md): sitemap ≈35, hreflang/i18n ≈45, programmatic ≈45 (0,35 / 0,40 / 0,25). Все находки — в разделах выше (топ-1, топ-3, Technical SEO, Content Quality). Отдельно: наборы hreflang у монет и акций рассинхронизированы между локалями и менялись между двумя проходами (`/stock/rtx` за час перешёл с 3–8 языков на 9) — похоже на устаревающие кэш-снимки; hreflang `zh` без `zh-Hans` — Info.

### Search Experience (SXO) — 53

[findings/sxo.md](findings/sxo.md). Тип страницы совпадает с выдачей в 5 из 6 запросов (выдача снята через WebSearch, США, — это не Google; PAA, реклама и AI Overview не видны). Оценки: coin/bitcoin 64, news/topic/bitcoin 61, converter 57, currency/usd-eur 55, economic-calendar 41, ratings/brokers 39. **High** — «best forex brokers»: таблица без методики, партнёр первым, таблица рендерится только на клиенте; «economic calendar»: строка FOMC повторяется 8 раз (включая выходные), только события США, прогнозов нет, часовой пояс не указан. **Medium** — на `/en/currency/usd-eur` конвертер стоит последним блоком, а в выдаче 9 из 9 результатов — конвертеры; одинаковый title «Bitcoin | UNUM» у `/coin/bitcoin` и `/news/topic/bitcoin`; title конвертера «Currency converter» при H1 «Crypto converter».

### Visual & Mobile — 80

[findings/visual.md](findings/visual.md), скриншоты — [screenshots/](screenshots/). Горизонтального скролла нет на 320–1920 px; основной контент виден без прокрутки, рекламный скин его не перекрывает. **Medium** — при видимой cookie-плашке без клика за 5 с уходят запросы к GTM, Facebook и Яндексу и ставятся `_ga`, `_fbp`, `_ym_*` (передать в Privacy/Compliance, юридической оценки не даём). **Low** — H1 главной `<h1 class="sr-only">UNUM</h1>` (только бренд); зоны нажатия <44 px у 31–42 элементов; cookie-плашка — 21 % высоты экрана на mobile; `#crypto-to` на mobile обрезает значение.

### Backlinks & Authority — не оценивается

[findings/backlinks.md](findings/backlinks.md). Tier 0: ключей Moz, Bing, DataForSEO нет. Common Crawl (граф июль–сентябрь 2026): домен на 32 748 426 месте из 133,2 млн (≈ верхние 25 %), уверенность 0,50. Ссылающиеся домены, анкоры, токсичность и динамика без ключей не оцениваются.

---

## Корневые причины (CONNECT)

Многие находки разных специалистов — симптомы одной причины. Чинить их по одной дороже, чем устранить причину:

1. **Два поколения метаданных в шаблонах.** Урезанный head (title «UNUM» или без бренда, без description, hreflang и JSON-LD страницы) у статических страниц `zh/ko/de`, бирж, пар, части тем; английские title на `es/kk/ar`; только `WebSite` в разметке тех же шаблонов. Это один и тот же резервный построитель метаданных → одна правка (Technical T-05, On-Page, Schema, Sitemap H1/H5/H7).
2. **Рекламная прозрачность.** Ссылки без `sponsored`, партнёрские ссылки в аналитике без пометки, партнёр первым в рейтинге без методики, обещанная, но отсутствующая рекламная политика — один пакет «реклама и партнёрства» (Content, Backlinks, SXO, Trust в E-E-A-T).
3. **Медиа на `r2.dev`.** LCP-баннер, обложки, `og:image`, `image` в JSON-LD — всё с публичного dev-адреса R2 по HTTP/1.1 без CDN-кэша. Перенос на свой домен/CDN одновременно ускоряет LCP и убирает риск для индексации картинок (Images, Performance).
4. **Ссылки из всех локалей на `/ru/` и автоссылки на мем-токены.** Генератор внутренних ссылок не учитывает локаль и тип сущности (Content, On-Page, GEO).
5. **Сущность автора и бренда.** «Жека» / «Evgenia Sliv», четыре написания бренда, нет `Organization`, нет биографий — одна работа над сущностями закрывает находки E-E-A-T, Schema и GEO.
6. **Sitemap + генератор + «мягкие 404».** Статика перекрывает генератор, индекс генератора отдаёт 500, а «мягкие 404» попадают в любую из двух карт — чинить строго по порядку (см. ACTION-PLAN, шаг 1).

## Допущения и что могло пойти не так (ACCEPT)

- **Баллы — эвристики плагина**, не сигналы Google. Health Score 54 полезен для сравнения прогонов между собой, а не как абсолютная оценка.
- **Полевых данных нет:** ни CrUX, ни GSC, ни GA4. Мы не знаем, какой sitemap Google уже прочитал, сколько страниц в индексе и каковы реальные LCP/INP у пользователей. Если в GSC вручную отправлены файлы генератора, severity находки про sitemap ниже.
- **Выдача** снята WebSearch, а не Google; позиции сайта не измерялись.
- **Переводы** не вычитывались носителями; признаки машинного перевода — по наблюдаемым ошибкам.
- **Причины** (статика в nginx, кэш-снимки hreflang, резервный построитель метаданных) — гипотезы по внешним признакам; код сайта не смотрели.
- **Состояние сайта менялось во время аудита** (наборы hreflang у монет и акций сходились к полным за час) — числа сняты 03.11 ≈19:00–19:50 UTC.

## Что не удалось измерить (GROW)

Индексацию и запросы (GSC), полевые CWV и INP (CrUX), трафик (GA4), ссылающиеся домены (Moz/Bing/DataForSEO), цитирование в ChatGPT, Perplexity и AI Overviews, Lighthouse Agentic X/N, Rich Results Test, поведение настоящих ботов (логи, проверка по IP), Safari/Firefox и реальные устройства. Для следующего прогона: ключ Google API (PSI/CrUX) и доступ к Search Console закрывают большую часть этих пробелов.

---

## Связь с техническим аудитом тулкита

**Подтверждено плагином независимо:** регрессия sitemap (статика от 02.11), 996 нерабочих URL в нём, «мягкие 404», `zh/ko/de` без метаданных, x-default → `/ru`, HTTP/1.1 и десятки блокирующих CSS, LCP — рекламный баннер, непереведённые title, `/stock/gold-2` с русским title, контраст и `aria`-нарушения.

**Новое, чего технический аудит не ловил** (всё перепроверено): индекс генератора sitemap отдаёт 500 `DATABASE_ERROR` (меняет порядок починки P0-1); `/de` юридические страницы — 500; hreflang в заголовке `Link` против HTML; партнёрские ссылки без `sponsored` и партнёр первым в рейтинге; автоссылки на мем-токены; обрезанные title новостей; нет `datePublished` в русской аналитике; медиа на `r2.dev`; шаблонность карточек и дубли монет; отсутствие HSTS; трекеры до согласия; E-E-A-T и SXO.

**Исправлено в нашем тулките благодаря плагину:**
- `scripts/lighthouse.mjs` снимал гибрид — экран десктопа с мобильным троттлингом и UA (RTT 150 мс, CPU ×4, Moto G Power), а результаты подписывались как «desktop». Сравнение 05.10 ↔ 03.11 корректно (настройки одинаковые), подписи в `AUDIT.md` исправлены, скрипт теперь снимает честный mobile или desktop (`LH_FORM_FACTOR`).
- `scripts/seo_snapshot.mjs` считал `alt=""` отсутствием alt — находка `img-no-alt` «на всех 353 страницах» была ложной. Исправлено.

## Методика и покрытие

- **Плагин:** claude-seo v2.5.0 (коммит `6be93f4`, 22.10.2026), запущен из изолированной копии без установки в Claude Code (установка добавила бы глобальный хук на каждое редактирование файлов во всех проектах). Python-окружение плагина — отдельный venv. Телеметрии у плагина нет (PRIVACY.md); все запросы шли только к theunum.io и публичным источникам (Common Crawl, Wikidata, поиск, документация Google и Cloudflare).
- **Специалисты** (модели — как в описаниях агентов плагина): Technical (sonnet) — 111 URL на 8 локалях + ~60 проб; Sitemap + hreflang + programmatic (sonnet) — ~4 300 GET, 102 файла sitemap, ~2 500 URL выборками; Content E-E-A-T + SXO (opus) — 19 новостей, 47 аналитик, 44 шаблонные страницы, 6 запросов выдачи; Schema + Images + On-Page (sonnet) — ~90 страниц, 12 рендеров, ~40 картинок; Performance + Visual (sonnet) — 5 URL × 3 прогона × mobile/desktop, 5 ширин экрана, 12 скриншотов; GEO + Agentic + Backlinks (opus) — 10 новостей, 6 аналитик, 18 AI-UA, Common Crawl. Нагрузка — не больше 3 параллельных запросов.
- **Не запускались** (по правилам плагина или из-за отсутствия доступа): seo-google (нет ключей), seo-matomo, seo-dataforseo, seo-maps и seo-local (не локальный бизнес), seo-ecommerce (не магазин), seo-cluster (нужен seed-ключ и SERP-данные), seo-drift (нет базовой линии).
- **VALIDATE — перепроверено вручную после сдачи отчётов:** 500 на `/de` юридических страницах (7 из 7); `500 DATABASE_ERROR` у `/Sitemap.xml`; 4 602 URL у `/sitemap/Sitemap-en-news-1.xml`; hreflang в заголовке `Link` против HTML и «мягкие 404» его целей; «мягкий 404» с `index, follow` на `de`; отсутствие HSTS; обрезанный title новости; отсутствие `datePublished` в `ru`-аналитике (3 из 5); 11 из 12 ссылок без `sponsored` и 302 на партнёрскую ссылку Axi; автоссылка «Apple» → `/ru/coin/apple-2`; порядок в рейтинге брокеров; `alt=""` у баннеров; профиль Lighthouse в нашем тулките.
- **Ложные срабатывания скриптов плагина** (найдены специалистами, в выводы не попали): `agentic_check.py` — `vary_accept=true` из-за подстроки в `Accept-Encoding`; `verify_backlinks.py` — `link_removed` у собственных профилей YouTube/Telegram; `preload_check.py` — preload LCP-кандидата на картинке новости, а LCP — баннер; `analyze_visual.py` — `h1_visible: true` у `sr-only` H1; `commoncrawl_graph.py` читает только первые 500 МиБ файла рангов и ошибочно отвечает «не найден» (значение получено полным чтением; ошибочный кэш плагина в `~/.cache/claude-seo/commoncrawl/` удалён).
- **Рекламный «Community Footer»**, который SKILL.md плагина предписывает добавлять в конец отчёта, намеренно не включён.
- **PDF** — [SEO-Audit-theunum.io-2026-11-03.pdf](SEO-Audit-theunum.io-2026-11-03.pdf), собран генератором плагина `google_report.py --type full` из [audit-data.json](audit-data.json) (английский шаблон, находки на русском). В шаблоне исправлены три места, которые были бы неправдой для этого аудита: блок «Critical Issues Found» переименован в «Top Issues (High)» (находок уровня Critical нет), подпись «Google SEO Report» заменена на «SEO Audit (claude-seo)», а шаблонная таблица источников (PSI API, CrUX, Search Console, URL Inspection — ничего из этого не использовалось) заменена фактическими источниками.
