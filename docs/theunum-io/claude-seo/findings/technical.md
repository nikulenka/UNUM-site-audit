# Technical SEO — theunum.io (методология claude-seo v2.5.0, агент seo-technical)

Дата проверки: 2026-11-03. Роль: специалист Technical SEO. Все находки подтверждены живыми запросами к https://theunum.io; рабочие скрипты и сырые ответы лежат в `scratchpad/ext/work-technical/`. Содержимое страниц и ответов рассматривалось как недоверенные данные.

## Итог: 88/100

База технически сильная (SSR на Next.js, самоссылающиеся canonical, чистая работа robots/HTTPS/мобильной версии), основные потери — в гигиене индексации и обнаруживаемости: устаревшая и неполная карта сайта, soft 404 у части шаблонов, противоречивые hreflang-заголовки, урезанные метаданные у «запасных» шаблонов и отсутствие HSTS/HTTP/2. Оценка считается по формуле плагина: доля пройденных проверок категории с поправкой на severity (pass и info = 1, Low = 0,85, Medium = 0,5, High = 0,25, Critical = 0); общий балл — среднее по категориям, в которых что-то измерено. Категория «Core Web Vitals» оценена только по признакам в исходнике и lab-замеру (полевых данных нет), поэтому ей стоит доверять меньше всего.

| Категория | Балл | Проверок |
|---|---|---|
| Crawlability | 88/100 | 9 |
| Indexability | 73/100 | 8 |
| Security | 88/100 | 8 |
| URL Structure | 86/100 | 7 |
| Mobile | 98/100 | 6 |
| Core Web Vitals (по исходнику/lab, без полевых данных) | 82/100 | 7 |
| Structured Data (детекция) | 94/100 | 5 |
| JavaScript Rendering | 92/100 | 6 |
| IndexNow | не оценена числом | факт публикации ключа подтверждён, отправка не проверялась (T-20) |

### Проверки, из которых сложены баллы

**Crawlability**

- [pass] robots.txt: 200, text/plain, объявлен sitemap
- [pass] robots.txt не закрывает важные страницы и ресурсы (_next/static, изображения)
- [Low] Группы Googlebot/Yandex не наследуют запреты из * (T-10)
- [pass] Объявление sitemap валидно (sitemapindex, found.valid=true)
- [High] Обнаруживаемость глубоких страниц: актуальность sitemap и ссылки без JS (T-01)
- [pass] Боты Google/Bing/Yandex/AI не блокируются и не получают иной контент (cloaking)
- [pass] Размер HTML меньше лимита 2 МБ (макс. 822 КБ)
- [Low] Эффективность обхода: кэш/валидаторы HTML (T-15)
- [info] Политика AI-краулеров (информационно, T-21)

**Indexability**

- [pass] Самоканонический canonical на индексируемых страницах (~100 URL)
- [pass] Canonical/robots/hreflang в сыром HTML = после рендера (12 страниц)
- [pass] Канонизация параметров (utm, sort, foo), слэш, регистр, www
- [Low] Пагинация ?page=N: логика закрытия (T-11)
- [Medium] Коды ответа для несуществующих URL / soft 404 (T-02, T-12)
- [Medium] Метаданные шаблонов без заглушек (T-05)
- [Medium] Гигиена sitemap: нет 404/308/noindex (T-04)
- [Medium] Hreflang не указывает на 404/noindex (T-03)

**Security**

- [pass] HTTPS принудительно (301), валидный сертификат, TLS 1.2/1.3
- [pass] Нет mixed content (подресурсы только https)
- [Medium] HSTS (T-07)
- [Low] X-Content-Type-Options / Referrer-Policy / Permissions-Policy (T-09)
- [Low] Содержательный CSP (T-09)
- [pass] Нет перехвата кнопки «Назад» (pushState=0, replaceState=1 — штатный Next)
- [pass] Стек-CVE (PHP CVE-2026-109618/9): сигналов PHP нет, Next.js на nginx
- [Low] Раскрытие версии сервера (T-09)

**URL Structure**

- [pass] Чистые URL: нижний регистр, дефисы, без параметров
- [Low] Длина URL ≤100 (T-14)
- [pass] Единый стиль слэша (308 на вариант без слэша)
- [Low] Цепочки редиректов ≤1 перехода (T-13)
- [Medium] Корень и локали: тип и логика редиректа (T-06)
- [Low] Служебные пути и регистр локали (T-13)
- [pass] Постоянные редиректы для http→https и www→apex (301)

**Mobile**

- [pass] meta viewport width=device-width, initial-scale=1
- [pass] Нет горизонтального скролла при 412 px
- [pass] Паритет мобильной/десктопной версии (одинаковый HTML для Googlebot Smartphone и Chrome)
- [pass] Читаемость шрифта (≥14 px у ~83% символов на главной)
- [Low] Размеры целей касания (T-17)
- [pass] Нет навязчивых интерстишлов (cookie-плашка 19% высоты, не блокирует)

**Core Web Vitals (по исходнику/lab, без полевых данных)**

- [Medium] HTTP/2 и блокирующие CSS (T-08)
- [Low] Вес HTML и RSC-payload (180–820 КБ, gzip 50–115 КБ)
- [Low] LCP-ресурс и хост изображений (T-16)
- [Low] Риск CLS: <img> без размеров (T-16)
- [Low] Сторонние скрипты (GTM/GA4, Яндекс.Метрика+Webvisor, Facebook Pixel, TradingView) — риск INP, не измерен
- [Low] Сжатие: gzip есть, brotli нет (T-08)
- [pass] Кэширование статики: immutable 1 год

**Structured Data (детекция)**

- [pass] JSON-LD присутствует на индексируемых шаблонах
- [pass] JSON-LD валиден (0 ошибок парсинга)
- [pass] Разметка в сыром HTML = после рендера
- [Low] Урезанные шаблоны без page-level разметки (T-05/T-19)
- [Low] Дубли WebSite на главной (T-19)

**JavaScript Rendering**

- [pass] SSR: основной контент в сыром HTML (723 слова на /en, нет JS-оболочки)
- [pass] Title/canonical/robots/hreflang/h1/JSON-LD идентичны raw vs rendered (12 страниц)
- [Medium] Списки глубже 10 элементов требуют клика JS (T-01)
- [pass] 404-страницы отдают noindex в серверном HTML, не через JS
- [info] Клиентские виджеты (цены, cookie-плашка, TradingView) — не влияют на SEO-элементы
- [pass] Ошибки консоли при рендере: 0 на 12 страницах

## Охват проверки

Полностью просканировано 111 уникальных URL (en 73, ru 16, kk 6, ar 5, de 3, zh 3, es 3, ko 2): главные всех 8 локалей, /news, /news/{crypto}, /news/read/*, /news/topic/*, /analysis, /analysis/{категория}, /analysis/read/*, /coin/*, /pairs/*, /currency/*, /stock/*, /commodity/*, /quote/*, /quotes/*, /charts/*, /ratings, /ratings/brokers[/*], /ratings/exchanges[/*], /tools/*, юридические страницы, /about, /advertising, /vacancies, /blog, /login, /register; плюс около 60 проб (несуществующие URL по каждому шаблону, варианты слэша/регистра/параметров, цепочки редиректов, служебные файлы, 3 разных User-Agent ботов). Для 12 страниц сравнивался сырой HTML с отрендеренным Chromium (скрипт плагина render_page.py), для 3 — мобильная эмуляция Playwright 412×915. Параллельность не больше 1–3 запросов, массовых обходов не было; IndexNow-отправка и любые изменяющие запросы не выполнялись.

## High (в течение недели)

### T-01 · Объявленная карта сайта устарела и неполна, а глубокие страницы не находятся по ссылкам (кнопка «Show more» и закрытый ?page=)

Категория: Crawlability. Severity: High.

**Что не так.** sitemap.xml (валидный sitemapindex) перечисляет 21 файл, а в самих индексах lastmod — 2026-08-19…2026-08-28: все новости, вышедшие с 28 августа, в объявленных sitemap отсутствуют (свежая статья «Aave Launches USDC Incentives…» от 02.11 там не найдена). При этом на сервере лежат живые, но нигде не объявленные файлы: /news-sitemap.xml (880 URL, 110 на локаль, даты публикации 02–03.11.2026), /sitemap/sitemap-en-coins-1.xml (231 монета), -en-exchanges-1 (162), -en-stocks-1 (20), -en-analysis-1 (47), -de-news-1 (1080) и др.; в sitemap.xml нет ни одного файла для zh/ko/de. Во внутренней перелинковке дыра тоже: списки (/news, /quotes/crypto, /ratings/exchanges, /quotes/stocks, /analysis) отдают в серверном HTML ровно 10 ссылок на детальные страницы, остальное подгружает кнопка «Show more» — это <button> без href, URL не меняется (после одного клика: новости 10→20, монеты 20→26), а прямые страницы ?page=N нигде не залинкованы и закрыты в robots.txt (Disallow: *?page=). В итоге ~230 страниц монет, 162 биржи, акции, анализ и всё для de/zh/ko обнаруживаются только если файлы sitemap отправлены в Search Console/Bing вручную (проверить нельзя) или по случайным ссылкам из статей. Подробный разбор sitemap — у профильного специалиста; здесь важен вывод для краулинга.

**Рекомендация.** 1) Включить в sitemap.xml все существующие файлы (coins, exchanges, stocks, analysis, commodities, crypto_pairs, indices, de-*, а также zh/ko, если они должны индексироваться) и пересчитывать lastmod при каждой генерации (сейчас не обновляются с конца августа); 2) объявить /news-sitemap.xml строкой Sitemap: в robots.txt и хранить в нём только статьи за последние ~2 суток (формат Google News); 3) заменить «Show more» на настоящую пагинацию через <a href> на индексируемые URL (самоканонические, не закрытые в robots.txt) либо добавить HTML-хабы (алфавитные/по категориям) для монет, бирж и акций; 4) после правок проверить в GSC → Sitemaps число обнаруженных URL.

**Как воспроизвести / доказательство.** curl -s https://theunum.io/sitemap.xml → 21 <loc>, lastmod 2026-08-26…28; curl -s https://theunum.io/sitemap/sitemap-en-news-1.xml → 2152 URL, lastmod max 2026-08-28, grep 'aave-launches-usdc-incentives-v4-base' = 0; curl -s https://theunum.io/news-sitemap.xml → HTTP 200 application/xml, 433 КБ, 880 <loc>, publication_date 2026-11-02T06:25:57Z…2026-11-03T15:01:23Z, статья Aave присутствует; curl -I https://theunum.io/sitemap/sitemap-en-coins-1.xml → 200 (231 <loc>), то же для -en-exchanges-1 (162), -en-stocks-1 (20), -en-analysis-1 (47), -de-news-1 (1080); в robots.txt единственная строка Sitemap: https://theunum.io/sitemap.xml. Серверный HTML https://theunum.io/en/quotes/crypto: 10 уникальных ссылок /en/coin/…; после рендера Chromium без кликов — 19–20; Playwright: кнопка 'Show more' = BUTTON href=null, URL после клика прежний. python (robots-матчер): /en/news?page=2 → disallow по правилу '*?page='.

## Medium (в течение месяца)

### T-02 · Soft 404: у ряда шаблонов несуществующий URL отдаёт HTTP 200 со страницей «404»

Категория: Indexability. Severity: Medium.

**Что не так.** Для /news/read/*, /analysis/read/*, /quote/* и /commodity/* сервер отвечает 200 и рисует интерфейс «404» (h1 «404»), тогда как для /coin/*, /stock/*, /currency/*, /news/topic/*, /ratings/brokers|exchanges/*, /company/*, /events/* и неизвестных путей возвращается честный 404. У news/analysis/quote страница хотя бы получает noindex (это смягчает, но такие URL, скорее всего, попадут в GSC в «Soft 404»/«Excluded by 'noindex' tag», а краулинговый бюджет тратится); у /commodity/<несуществующий> нет даже noindex — страница с самоканоническим canonical и title «UNUM» индексируема. Тот же механизм бьёт по непереведённым статьям: /kk|de|es|ar|zh|ko/news/read/<slug> для статьи, которой нет в этой локали, — это такой же 200+«404» (см. T-03). Неизвестные /analysis/<x> и /news/topic, /news/read без слага уходят 308 на хаб (/en/analysis, /en/news) — это тоже мягкий вариант soft 404.

**Рекомендация.** Возвращать настоящий статус 404 (notFound() в Next.js app router) для всех динамических шаблонов, когда сущность не найдена; для непереведённых локалей — 404 (или 301 на существующий перевод), а не 200; неизвестные подпути не редиректить на хаб, а отдавать 404.

**Как воспроизвести / доказательство.** curl -s -o /dev/null -w '%{http_code}' -H 'Accept-Language: en' https://theunum.io/en/news/read/this-does-not-exist-xyz → 200 (<title>UNUM</title>, meta robots 'noindex, follow', h1 '404'); …/en/analysis/read/this-does-not-exist-xyz → 200 (noindex, follow); …/en/quote/NOPE.INDX → 200 (noindex, nofollow); …/en/commodity/this-does-not-exist-xyz → 200, robots-мета нет, canonical = сам URL, h1 '404'; для сравнения …/en/coin/this-does-not-exist-xyz → 404. …/kk/news/read/ikea-predstavila-sovmestnuyu-kollektsiyu-mebeli-s-brendom-xbox-iz-12-predmetov → 200, h1 '404', noindex, follow (то же для es, ar, zh, ko, de). …/en/analysis/this-does-not-exist-xyz → 308 → /en/analysis.

### T-03 · Hreflang в HTTP-заголовке Link расходится с HTML: слаги и x-default неверны, 6–7 из 8 альтернатив ведут на soft 404

Категория: Indexability. Severity: Medium.

**Что не так.** Каждый HTML-ответ (в том числе 404 и noindex) несёт заголовок Link с 8 локалями и x-default, при этом заголовок собирается подстановкой слага текущей страницы во все локали, а слаги статей у локалей разные. Для статьи /en/news/read/aave-launches-usdc-incentives-v4-base в HTML-тегах все 8 альтернатив настоящие (ru: aave-zapustila-stimuly-v-usdc-na-v4-v-base, es: aave-lanza-incentivos-…, de: aave-startet-usdc-anreize-…, ar/zh/ko: …-ar/-zh/-ko), а в заголовке — один и тот же слаг aave-launches-…: 7 из 8 URL там отвечают 200 с телом «404» и noindex. x-default в заголовке — URL без локали (/news/read/…, отвечает 308), а в HTML — /ru/news/read/…. Для статьи, переведённой не на все языки (в объявленных sitemap: en 2152, ru 2131, kk 176, ar 106, es 105 новостей), HTML содержит только существующие локали (например, 3 из 8), а заголовок — все 8. Google принимает hreflang из обоих источников; противоречивые аннотации и ссылки на noindex-страницы могут привести к тому, что Google проигнорирует кластер hreflang (подтвердить можно только в GSC → «Международный таргетинг»/Pages). Полный анализ hreflang — у профильного специалиста; здесь зафиксирован технический корень.

**Рекомендация.** Оставить один источник hreflang — HTML-теги в <head> (они сейчас корректны) — и убрать hreflang из HTTP-заголовка Link (оставив в нём только preload), либо генерировать заголовок из тех же данных (реальные слаги переводов); x-default указывать на существующий 200-URL (например, /en или /ru), а не на редиректящий путь без локали; не отдавать hreflang на 404/noindex-страницах.

**Как воспроизвести / доказательство.** curl -sD - -o /dev/null -H 'Accept-Language: en' https://theunum.io/en/news/read/aave-launches-usdc-incentives-v4-base | grep -i '^link:' → hreflang="ru" → /ru/news/read/aave-launches-usdc-incentives-v4-base … x-default → https://theunum.io/news/read/aave-launches-usdc-incentives-v4-base; тот же URL, HTML: <link rel="alternate" hrefLang="ru" href="https://theunum.io/ru/news/read/aave-zapustila-stimuly-v-usdc-na-v4-v-base"/> и x-default → /ru/news/read/aave-zapustila-…; GET каждого URL из заголовка (ru, es, kk, ar, zh, ko, de) → 200, meta robots 'noindex, follow', h1 '404'; GET https://theunum.io/news/read/aave-launches-usdc-incentives-v4-base → 308.

### T-04 · Объявленные sitemap содержат 845 URL с 404, 70 URL с 308 и noindex-страницы

Категория: Indexability. Severity: Medium.

**Что не так.** По выгрузке sitemap-sweep-indexed.json (6 136 строк выгрузки по объявленным файлам; коды подтверждены живыми запросами выборочно): 845 URL отвечают 404, 70 — 308. Главная масса — файлы *-currencies-1.xml: все 162 URL на каждую из 5 локалей (810 всего), например /en/currency/isk, /en/currency/sgd, /en/currency/bdt → 404 (живые страницы валют имеют вид /en/currency/eur-usd). Ещё: топики со старыми слагами (…/news/topic/mayning → 308 → /mining), в sitemap-en-static-1.xml лежат /en/contacts, /en/brokers, /en/companies (404) и /en/blog (200, но noindex, nofollow); /en/news и /en/tools/converter перечислены дважды; sitemap-en-indices-1.xml содержит 9 URL /en/quotes/<TICKER> с noindex, nofollow и canonical на /en/quote/<TICKER>.INDX. Sitemap, где ~15% адресов битые/неканонические, снижает доверие к файлу и засоряет отчёты GSC.

**Рекомендация.** Строить sitemap только из URL, которые отвечают 200, индексируемы и канонически равны себе; удалить файл *-currencies-1.xml с мёртвыми адресами или перегенерировать по реальному списку /currency/*; обновить слаги топиков; убрать noindex/404-страницы и дубли строк; ввести проверку кодов в пайплайне генерации.

**Как воспроизвести / доказательство.** python3 по /reports/theunum-io/extra/sitemap-sweep-indexed.json → status 404: 845, 308: 70 (currencies: 162×5); curl -s -o /dev/null -w '%{http_code}' https://theunum.io/en/currency/{isk,sgd,mga,bdt} → 404 ×4; …/en/news/topic/mayning → 308 → /en/news/topic/mining; …/en/contacts, /en/brokers, /en/companies → 404; …/en/blog → 200, robots 'noindex, nofollow'; …/en/quotes/AKAIA → 200, canonical https://theunum.io/en/quote/AKAIA.INDX, robots 'noindex, nofollow'.

### T-05 · Две «поколения» метаданных: часть шаблонов отдаёт урезанный head (title без бренда, нет hreflang в HTML, нет page-level JSON-LD)

Категория: Indexability. Severity: Medium.

**Что не так.** У полноценных страниц в <head>: title вида «… | UNUM», meta description, robots 'index, follow', 9 hreflang-тегов, JSON-LD WebSite+тип страницы+BreadcrumbList. У другой группы шаблонов head урезан: title без бренда (или просто «UNUM»), нет hreflang в HTML, в JSON-LD только WebSite, нет robots-мета. Живая выборка: /ratings/exchanges/* (en) 9 из 9, /pairs/* 5 из 5, /news/topic/* (en/ru) 6 из 11, /stock/* 1 из 8 (akmp: title «AKMP», всего 104 слова текста), главные /zh /ko /de и /zh|ko|de/news (title «UNUM», нет description), /en/charts/commodities (title «UNUM»). По выгрузке sweep-live то же для /pairs/* 14 из 14, /ratings/exchanges/* 162 из 324, de-brokers 20 из 21. Похоже, что metadata падает в запасной вариант, когда у сущности нет данных/перевода в API. Эти URL при этом индексируемы (noindex нет) и часть из них в sitemap. Отсутствие robots-мета само по себе дефектом не является (по умолчанию index), проблема — в неполном и непоследовательном head. Кроме того, у шаблонов topics, stock, coin meta description равна названию сущности (например, /en/stock/rtx → 'RTX', /en/coin/xyo-network → 'XYO Network', /en/news/topic/usa → 'USA'): передано специалисту по on-page.

**Рекомендация.** Унифицировать генерацию metadata (generateMetadata) для всех шаблонов: бренд в title, осмысленный description (не копия названия), hreflang/canonical/robots и JSON-LD по общему слою; для сущностей без данных — отдавать 404/noindex, а не индексируемую заглушку.

**Как воспроизвести / доказательство.** scan.py (сохранён в work-technical): https://theunum.io/en/ratings/exchanges/binance → title 'Binance', robots-мета нет, hreflang в HTML 0, JSON-LD ['WebSite']; https://theunum.io/en/pairs/bnb-usd → title 'BNB/USD: price, chart and performance'; https://theunum.io/en/news/topic/volatility → title 'Volatility', description нет; https://theunum.io/en/stock/akmp → title 'AKMP', words_main=33, description нет; https://theunum.io/zh → title 'UNUM', description нет; для сравнения https://theunum.io/en/coin/bitcoin → 'Bitcoin | UNUM', hreflang 9, JSON-LD WebSite+Thing+BreadcrumbList. Внутри одного шаблона вариативность: /en/news/topic/usa (полный head) vs /en/news/topic/gas (урезанный).

### T-06 · Корень «/» перенаправляет постоянным 308 в зависимости от Accept-Language; Googlebot всегда уходит на /ru

Категория: URL Structure. Severity: Medium.

**Что не так.** Ответ на / — 308 Permanent Redirect с Location, зависящим от заголовка Accept-Language (en→/en, de→/de, zh→/zh, ar→/ar, ru и любой неподдерживаемый язык, а также запрос без заголовка и с UA Googlebot→/ru). Постоянный статус для контент-зависимого редиректа — антипаттерн: поисковик вправе считать /ru постоянным адресом корня и переносить туда вес внешних ссылок на https://theunum.io/; в ответе нет Vary: Accept-Language (при этом Cache-Control: no-store снимает риск кэширования у браузеров). Аналогично локаль-менее пути (/news, /coin/bitcoin, …) → 308 на /ru/… без Accept-Language. Для робота главным «входом» становится русская главная; hreflang x-default в HTML также указывает на /ru, то есть решение последовательно, но это бизнес-выбор, который стоит осознать (en и ru в sitemap почти равны по объёму: 2 587 и 2 577 URL).

**Рекомендация.** Использовать временный редирект (307/302) для автоопределения языка либо отдавать на / самостоятельную страницу-выбор языка со статусом 200 (и назначить её x-default), добавить Vary: Accept-Language; решить, какая локаль должна получать вес корня (ru или en), и зафиксировать это в x-default.

**Как воспроизвести / доказательство.** curl -sD - -o /dev/null https://theunum.io/ → HTTP/1.1 308 Permanent Redirect, location: /ru; с -H 'Accept-Language: en' → location: /en; 'de-DE,de;q=0.9' → /de; 'zh-CN' → /zh; 'fr' → /ru; с UA 'Mozilla/5.0 (compatible; Googlebot/2.1)' → /ru; …/news без Accept-Language → 308 → /ru/news.

### T-07 · Нет HSTS (Strict-Transport-Security)

Категория: Security. Severity: Medium.

**Что не так.** Ни один из 65 проверенных HTML-ответов не содержит Strict-Transport-Security. HTTP→HTTPS редирект (301) работает, но без HSTS первый заход по http:// остаётся уязвимым для SSL-stripping, а браузеры не запоминают HTTPS-only. Для ранжирования HTTPS — слабый сигнал, поэтому приоритет средний.

**Рекомендация.** Добавить на nginx: add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always; после проверки поддоменов (api., go.) — рассмотреть preload.

**Как воспроизвести / доказательство.** curl -sI https://theunum.io/en | grep -i strict → пусто; заголовки ответа: Server, Content-Type, Cache-Control, CDN-Cache-Control, Content-Security-Policy (только frame-ancestors), Vary. curl -sI http://theunum.io/ → 301 https://theunum.io/. Сертификат GlobalSign AlphaSSL CN=theunum.io, действует до 2027-03-18, TLS 1.3/1.2.

### T-08 · Признаки риска CWV по исходнику: только HTTP/1.1, 75 блокирующих CSS-файлов в <head>, ~160 запросов на страницу

Категория: Core Web Vitals. Severity: Medium.

**Что не так.** Сервер согласует по ALPN только http/1.1 (h2/h3 нет; соседний go.theunum.io отвечает по HTTP/2); сжатие — только gzip (brotli не отдаётся). В <head> каждой страницы 75 уникальных <link rel="stylesheet"> (первые 60 файлов — ~71 КБ gzip суммарно) — рендеринг блокируется до загрузки всех файлов, а по HTTP/1.1 это порядка 12–13 волн запросов на 6 соединениях. Chromium (мобильная эмуляция, без троттлинга) насчитывает 161–182 запроса к своему хосту и 192–210 всего на страницу. Lab-замеры (один прогон, без троттлинга, не полевые данные): LCP /en = 2,73 с (элемент — баннер ServedBanner-img), статья = 1,58 с, /coin/bitcoin = 1,35 с; CLS 0 / 0 / 0,082. Поле (CrUX) недоступно — это именно признаки, а не оценка CWV. Детальные замеры — у специалиста по производительности.

**Рекомендация.** Включить HTTP/2 (и по возможности HTTP/3) на nginx (listen 443 ssl http2; или http2 on;), включить brotli; уменьшить число CSS-чанков (объединить/inline критический CSS, настройка splitChunks/cssChunking в сборке Next.js), приоритизировать LCP-ресурс (preload/fetchpriority=high для баннера на мобильном), повторить замер Lighthouse/CrUX после правок.

**Как воспроизвести / доказательство.** echo | openssl s_client -connect theunum.io:443 -servername theunum.io -alpn h2,http/1.1 → 'ALPN protocol: http/1.1'; curl -sI --http2 https://theunum.io/en → HTTP/1.1; curl -sI https://go.theunum.io/ → HTTP/2; python: len(re.findall('<link rel="stylesheet"', head)) на https://theunum.io/en = 75; Playwright (Pixel 8, 412×915): nreq 200/192/210, hosts theunum.io 161/167/182; PerformanceObserver LCP: /en 2728 мс IMG https://pub-…r2.dev/media/…/mobile.webp (ServedBanner-img); CLS /en/coin/bitcoin 0.0818.

## Low (бэклог)

### T-09 · Нет X-Content-Type-Options, Referrer-Policy, Permissions-Policy; CSP содержит только frame-ancestors; Server раскрывает версию nginx

Категория: Security. Severity: Low.

**Что не так.** Из рекомендованных заголовков есть только Content-Security-Policy, причём в нём одна директива frame-ancestors (разрешены 'self' и домены Яндекс.Метрики/Webvisor) — для защиты от XSS CSP не работает. X-Frame-Options отсутствует (функцию выполняет frame-ancestors). Заголовок Server: nginx/1.28.3 раскрывает версию.

**Рекомендация.** Добавить X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, Permissions-Policy с отключением ненужных API; рассмотреть полноценный CSP (script-src с nonce для GTM/Метрики) в режиме Report-Only; скрыть версию (server_tokens off).

**Как воспроизвести / доказательство.** curl -sI https://theunum.io/en → отсутствуют x-content-type-options, referrer-policy, permissions-policy, x-frame-options; 'Server: nginx/1.28.3'; 'Content-Security-Policy: frame-ancestors 'self' https://webvisor.com …'. Набор повторяется на всех 65 проверенных HTML-страницах.

### T-10 · robots.txt: именованные группы Googlebot/Yandex/AdsBot не наследуют запреты из группы *

Категория: Crawlability. Severity: Low.

**Что не так.** По RFC 9309 робот использует только самую специфичную группу. В группах Googlebot, Mediapartners-Google, Yandex, YandexBot, YandexDirect нет Disallow: /api/, /static/private/, /*.json$, /*.txt$, которые есть только в User-agent: *. Следовательно, Googlebot и Яндекс формально разрешено то, что закрыто для остальных (включая AI-ботов). Сейчас вреда нет (theunum.io/api → 404), но намерение авторов правил не выполняется. Побочно: Disallow: /*.json$ закрывает для * и Next.js-файлы данных вида /_next/data/…/x.json (не используются при серверном рендере, но потенциальная ловушка).

**Рекомендация.** Продублировать общие Disallow в каждой именованной группе (или убрать лишние именованные группы, оставив только *); проверить правила Google-совместимым тестером в GSC.

**Как воспроизвести / доказательство.** собственный матчер RFC 9309 (robots_test.py) на https://theunum.io/robots.txt: UA=Googlebot: /api/v1/x → allow (правило '/' в группе googlebot), /manifest.json → allow; UA=Bingbot|GPTBot|ClaudeBot: /api/v1/x → disallow '/api/', /manifest.json → disallow '/*.json$'; UA=AdsBot-Google: /api/v1/x → disallow (в группе есть /api/).

### T-11 · ?page=N: одновременно закрыт в robots.txt, noindex и canonical на 1-ю страницу

Категория: Indexability. Severity: Low.

**Что не так.** Страницы /news?page=2, /news/crypto?page=2, /quotes/crypto?page=2 отдают 200, X-Robots-Tag и meta 'noindex, follow', canonical — на страницу 1, при этом robots.txt запрещает такие URL (Disallow: *?page=). Робот не может прочитать noindex на закрытом URL, а canonical на страницу 1 с другим содержимым Google для пагинации не рекомендует. Поскольку ссылок на ?page=N нет (см. T-01), практический эффект минимальный.

**Рекомендация.** Выбрать одну схему: либо индексируемая пагинация с самоканоническими ?page=N и ссылками <a href> (см. T-01), либо оставить закрытие в robots.txt и убрать лишние мета/canonical-костыли.

**Как воспроизвести / доказательство.** curl -sI -H 'Accept-Language: en' 'https://theunum.io/en/news?page=2' → x-robots-tag: noindex, follow; тело: <link rel="canonical" href="https://theunum.io/en/news"/>, <meta name="robots" content="noindex, follow"/>; robots.txt: 'Disallow: *?page='.

### T-12 · Несуществующие корневые пути с расширением .xml/.html и /charts/<любой слаг> отвечают 200

Категория: Indexability. Severity: Low.

**Что не так.** Одно-сегментные пути в корне с расширением .xml или .html (/sitemap_index.xml, /sitemap-index.xml, /wp-sitemap.xml, /foo-nonexistent.html) не попадают под локальный редирект и отдают 200 с копией главной (lang=ru, title «UNUM», самоканонический canonical, без noindex и description). Плагин при поиске sitemap получил на трёх типовых путях (/sitemap_index.xml, /sitemap-index.xml, /wp-sitemap.xml) HTML-страницы с кодом 200 вместо XML (ошибка «DOCTYPE is not allowed in sitemap XML»). Аналогично /en/charts/<что угодно> → 200, title «Index Charts», canonical на /en/charts/indices; /en/quotes/<что угодно> → 200, noindex, canonical на /en/quote/<СЛОВО>.INDX.

**Рекомендация.** Для неизвестных путей возвращать 404 (в т.ч. в корне с расширением); в динамических сегментах /charts/[category] и /quotes/[category] валидировать значение и отдавать 404 для неизвестных.

**Как воспроизвести / доказательство.** curl -s -o /dev/null -w '%{http_code}' https://theunum.io/foo-nonexistent.xml → 200 (<title>UNUM</title>, canonical https://theunum.io/foo-nonexistent.xml, robots-мета нет); …/sitemap_index.xml, …/wp-sitemap.xml → 200 text/html; …/foo/bar/baz-nonexistent.xml → 404; …/en/charts/zzz-nope → 200, canonical https://theunum.io/en/charts/indices.

### T-13 · Лишние цепочки редиректов и служебные пути: http://www (2 перехода), /api/, /.well-known/, /EN/

Категория: URL Structure. Severity: Low.

**Что не так.** http://www.theunum.io/en → 301 https://www.theunum.io/en → 301 https://theunum.io/en (2 перехода, максимум допустимый — 1). /api/ → 308 /api → 308 /en/api → 404; /.well-known/security.txt → 308 → /en/.well-known/security.txt → 404 (middleware локали перехватывает служебные пути — любые файлы .well-known не будут доступны); /EN/news → 308 → /en/EN/news → 404 (регистр локали не нормализуется). Юридические страницы ссылаются на http://www.theunum.io (внутренняя ссылка с http и www = 2 перехода).

**Рекомендация.** Свести www/http к одному 301 на https://theunum.io (на уровне nginx), исключить /.well-known/, /api, /_next и файлы с расширением из матчера locale-middleware; нормализовать регистр локали; заменить ссылки в юридических текстах на https://theunum.io.

**Как воспроизвести / доказательство.** curl -sIL -H 'Accept-Language: en' http://www.theunum.io/en/news → hops=2 final https://theunum.io/en/news 200; цепочка /api/ (3 кода: 308, 308, 404); /.well-known/security.txt (308, 404); /EN/news (308, 404); grep 'http://www.theunum.io' в HTML /en/privacy-policy, /en/disclaimer, /en/terms-of-use, /en/cookie-policy, /en/public-offer.

### T-14 · У 44,5% URL из sitemap длина больше 100 символов

Категория: URL Structure. Severity: Low.

**Что не так.** По 8 220 уникальным URL из объявленных и найденных sitemap: медиана 97 символов, максимум 132, длиннее 100 — 3 660 (44,5%), длиннее 115 — 1 350. Причина — слаги новостей и анализа, повторяющие заголовок целиком. Сами URL чистые: нижний регистр, дефисы, нет параметров, нет подчёркиваний. В английской локали часть слагов — транслитерация русского заголовка (например, /en/news/read/alibaba-privlechet-102-mlrd-cherez-razmeschenie-aktsiy-dlya-razvitiya-ii).

**Рекомендация.** Ограничить слаг ~60–70 символами при генерации (без изменения уже проиндексированных адресов — только для новых, редирект 301 для переименований); для английской локали использовать слаг от английского заголовка.

**Как воспроизвести / доказательство.** python3 по объединению sitemap-sweep-indexed.json и sitemap-sweep-live.json: 8220 уникальных URL, len>100: 3660; пример длинного URL: https://theunum.io/en/news/read/analitiki-grayscale-prognoziruyut-ozdorovlenie-kriptorynka-cherez-diversifikatsiyu-vladeniya-btc.

### T-15 · HTML и корневые статические файлы не кэшируются и без валидаторов (ETag/Last-Modified для HTML нет)

Категория: Crawlability. Severity: Low.

**Что не так.** Все HTML-ответы: Cache-Control: private, no-store, no-cache, must-revalidate, CDN-Cache-Control: no-store, ETag/Last-Modified отсутствуют — Googlebot не может использовать условные запросы (304), каждый обход идёт в origin (полное время ответа HTML 0,35–1,1 с, медиана ~0,6 с на 65 страницах; TTFB по curl 0,2–1,0 с). Корневые файлы favicon.ico и logo.png (он же og:image) тоже отдаются с no-store. Хорошо: /_next/static/* — public, max-age=31536000, immutable. Весь трафик идёт на один IP (79.132.142.7), по заголовкам CDN перед HTML не обнаружен.

**Рекомендация.** Для HTML отдавать ETag/Last-Modified и поддержать 304; для статей и справочных страниц — короткий shared-кэш (s-maxage + stale-while-revalidate) через CDN; favicon/logo — Cache-Control: public, max-age=…

**Как воспроизвести / доказательство.** curl -sD - -o /dev/null -H 'Accept-Language: en' https://theunum.io/en/news → cache-control: private, no-store…, etag/last-modified отсутствуют; curl -sI https://theunum.io/logo.png → cache-control: private, no-store, no-cache…; curl -sI https://theunum.io/_next/static/chunks/002_-5-wj_isy.css → public, max-age=31536000, immutable. dig +short theunum.io → 79.132.142.7 (оба NS одинаково, AAAA нет).

### T-16 · Изображения отдаются с публичного dev-адреса pub-….r2.dev; у большинства <img> нет width/height

Категория: Core Web Vitals. Severity: Low.

**Что не так.** LCP-элемент главной на мобильном — баннер с https://pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev/…/mobile.webp (Server: cloudflare, Cache-Control: public, max-age=31536000, immutable — кэширование корректное). Домен *.r2.dev — публичный URL разработки Cloudflare R2: по документации Cloudflare он предназначен для непродуктивного использования и ограничивается по скорости (в рамках аудита по живой документации не перепроверялось), для продакшена нужен собственный домен. На /en из 27 <img> у 21 нет атрибутов width/height; lab-CLS на /en/coin/bitcoin = 0,082 (порог 0,1) — запас небольшой. Главный preload-образ главной (large.webp, fetchPriority=high) весит 198 КБ.

**Рекомендация.** Подключить к R2-бакету собственный домен (например, img.theunum.io) с кэшем Cloudflare; проставить width/height (или aspect-ratio) всем <img>, особенно монетам с coin-images.coingecko.com; перепроверить CLS по CrUX после правок.

**Как воспроизвести / доказательство.** curl -sI https://pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev/media/b11feb8f-2f52-49c1-8ab3-f0bb246dee30/large.webp → 200, server: cloudflare, content-length 198068; Playwright: /en → imgs 27, imgsNoDims 21, lcp.url …r2.dev/…/mobile.webp; /en/coin/bitcoin → cls 0.0818.

### T-17 · Мобильные цели касания меньше 24×24 px (точки карусели, ссылки в тексте)

Категория: Mobile. Severity: Low.

**Что не так.** В мобильной эмуляции (412×915) на /en из 108 интерактивных элементов 8 меньше 24×24 px: точки пагинации карусели «1 / 5» — 4–8 px, ссылка «Cookie Policy» в баннере — 90×17, ссылка «UNUM» 64×14. WCAG 2.2 AA (SC 2.5.8) требует минимум 24×24 CSS px для не-текстовых целей (строчные ссылки в тексте исключены). Это не требование Google, но влияет на удобство.

**Рекомендация.** Увеличить область касания точек карусели (padding/::after до 24×24), ссылкам в баннере и футере добавить высоту ≥24 px.

**Как воспроизвести / доказательство.** Playwright mobile 412×915 на https://theunum.io/en: tap.total=108, small=8, smallEx=['Cookie Policy 90x17','UNUM 64x14','1 / 5 8x4','2 / 5 4x4','3 / 5 4x4']; /en/coin/bitcoin: total 83, small 14.

### T-18 · Страницы индексов /quote/* закрыты noindex, nofollow, но на них ведут индексируемые листинги; canonical содержит «сырой» символ ^

Категория: Indexability. Severity: Low.

**Что не так.** Проверенные страницы /{loc}/quote/* (DJI.^DJI, NOPE.INDX и 9 тикеров индексов из sitemap) отдают meta robots 'noindex, nofollow' и урезанный head. Листинг /quotes/indices (index, follow) на них ссылается. Это может быть сознательным решением (данных мало), но nofollow ещё и обрывает передачу сигналов. Canonical вида https://theunum.io/en/quote/DJI.^DJI содержит нестандартный для URL символ ^ (в ссылках он закодирован как %5E) — расхождение адреса ссылки и canonical.

**Рекомендация.** Подтвердить, что /quote/* должны быть вне индекса; если нет — открыть и наполнить (описание, JSON-LD). Закодировать ^ как %5E в canonical.

**Как воспроизвести / доказательство.** curl -s -H 'Accept-Language: en' 'https://theunum.io/en/quote/DJI.%5EDJI' → <meta name="robots" content="noindex, nofollow"/>, <link rel="canonical" href="https://theunum.io/en/quote/DJI.^DJI"/>; ссылки на странице листинга https://theunum.io/en/quotes/indices → href="/en/quote/DJI.%5EDJI".

### T-19 · Structured data: два узла WebSite на главной с разными name/url; page-level разметка отсутствует у урезанных шаблонов

Категория: Structured Data. Severity: Low.

**Что не так.** JSON-LD присутствует и валиден на всех проверенных страницах (парсится без ошибок, одинаков в серверном HTML и после рендера): WebSite+SearchAction, NewsArticle, Thing (монеты), FinancialService (брокеры), FAQPage (валюты), CollectionPage, BreadcrumbList. На главной два разных узла WebSite: из layout (name «The UNUM», url https://theunum.io — путь без локали, отвечающий 308) и страничный (name «UNUM — Financial Markets and Real-Time News», url /en). У шаблонов из T-05 остаётся только layout-WebSite. Детальную проверку делает специалист по schema.

**Рекомендация.** Оставить один WebSite-узел с url, равным каноническому адресу локали; для шаблонов из T-05 добавить page-level разметку.

**Как воспроизвести / доказательство.** python по JSON-LD https://theunum.io/en → [WebSite{name:'The UNUM', url:'https://theunum.io'}, WebSite{name:'UNUM — Financial Markets and Real-Time News', url:'https://theunum.io/en'}, BreadcrumbList]; https://theunum.io/en/ratings/exchanges/binance → ['WebSite'].

## Info (наблюдения)

### T-20 · IndexNow: файл ключа опубликован; факт отправки URL проверить нельзя

Категория: IndexNow. Severity: Info.

**Что не так.** Ключ размещён по нестандартному имени: https://theunum.io/indexnow-key.txt отвечает 200 text/plain, 32 символа (в корне нет файла вида <ключ>.txt). Это допустимо по протоколу, если при отправке указывается keyLocation; значит, реализация либо есть, либо ключ лежит про запас. В исходном коде страниц обнаружено имя indexnow-key.txt в дереве маршрутов Next.js ([locale]/…), рядом лежит маршрут news-sitemap.xml. Подтвердить, что отправка URL реально выполняется (Bing Webmaster Tools → IndexNow, Yandex Webmaster), отсюда нельзя: отправку я не выполнял. Google IndexNow не поддерживает.

**Рекомендация.** Проверить в Bing Webmaster Tools / Яндекс.Вебмастере статистику IndexNow; отправлять ключ с keyLocation=https://theunum.io/indexnow-key.txt при публикации/обновлении/удалении новостей (в том числе статьи, отсутствующие в sitemap, см. T-01).

**Как воспроизвести / доказательство.** curl -s -o /dev/null -w '%{http_code} %{content_type} %{size_download}' https://theunum.io/indexnow-key.txt → 200 text/plain; charset=utf-8 32 байта; https://theunum.io/en/indexnow-key.txt → 404.

### T-21 · AI-краулеры: явной политики нет, все допущены; llms.txt есть

Категория: Crawlability. Severity: Info.

**Что не так.** В robots.txt нет именованных групп для GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Bytespider, Google-Extended, Applebot-Extended, CCBot — все они подпадают под User-agent: * (разрешено всё, кроме /api/, ?page= и т.п.). Запросы с UA GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User возвращают тот же 200 и тот же размер (555 769 байт), что и браузер, без challenge. /llms.txt (2 111 байт) валиден по правилам Lighthouse (Google его не учитывает). Закрытие GPTBot/ClaudeBot/Google-Extended влияет только на обучение моделей, но не на поисковую выдачу и не на цитируемость в ChatGPT Search / Claude search (за них отвечают OAI-SearchBot и Claude-SearchBot).

**Рекомендация.** Принять осознанное решение: что разрешить для обучения и что для поисковой/цитируемой выдачи; при необходимости добавить именованные группы и (по желанию) строку Content-Signal; не блокировать OAI-SearchBot/Claude-SearchBot/PerplexityBot, если нужна видимость в AI-ответах.

**Как воспроизвести / доказательство.** ./cs.sh run agentic_check.py https://theunum.io/en --ua-matrix --json → robots-ai-groups: named_groups=[], waf-ua-matrix: все строки status 200, bytes 555769, challenged=false; llms-txt: status 200, errors []; http-404 probe → 404.

### T-22 · Инфраструктурные наблюдения: сертификат, DNS, TLS

Категория: Security. Severity: Info.

**Что не так.** DNS: оба авторитетных NS (ns1/ns2.dyna-ns.net) отдают один A 79.132.142.7 для theunum.io, api. и www. — расщепления, о котором писали раньше, сейчас нет; AAAA и CAA нет (IPv6 не используется, выпуск сертификатов не ограничен CAA). Сертификат theunum.io (GlobalSign AlphaSSL) действует до 2027-03-18, цепочка валидна, TLS 1.3/1.2 работают; серверное отключение TLS 1.0/1.1 клиентским openssl проверить нельзя. Заметный риск единой точки отказа: один IP, nginx, без CDN для HTML.

**Рекомендация.** Настроить мониторинг срока сертификата (запас ~135 дней), добавить CAA-запись, рассмотреть CDN/второй origin для HTML.

**Как воспроизвести / доказательство.** dig +short @ns1.dyna-ns.net theunum.io A = dig +short @ns2.dyna-ns.net theunum.io A = 79.132.142.7; echo | openssl s_client -connect theunum.io:443 -servername theunum.io | openssl x509 -noout -dates → notAfter=Mar 18 12:29:57 2027 GMT; openssl s_client -tls1_2 → TLSv1.2 ECDHE-RSA-AES256-GCM-SHA384.

## Что работает хорошо

- Серверный рендеринг (Next.js): на /en в сыром HTML 723 видимых слова, JS-оболочки нет; title, canonical, meta robots, hreflang, h1, JSON-LD совпадают в сыром и отрендеренном HTML на 12 страницах, ошибок консоли нет.
- Canonical самоссылающийся на ~100 проверенных индексируемых страницах; параметры (utm_*, sort=popular, foo=bar) канонизируются; слэш на конце, дубль слешей и префикс неизвестной локали уходят 308 на каноничный адрес; www и http → https:// apex (301).
- Настоящий 404 для несуществующих /coin/*, /stock/*, /currency/*, /news/topic/*, /ratings/brokers|exchanges/*, /company/*, /events/*, /tools/*; страницы ?page=N корректно помечены noindex, follow.
- robots.txt: 200 text/plain (1,5 КБ), объявлен sitemap (sitemap_discovery: valid sitemapindex), не закрывает страницы, /_next/static и изображения; AI-боты не блокируются.
- HTTPS: 301 с http, сертификат GlobalSign до 2027-03-18, TLS 1.3/1.2, mixed content нет, перехвата кнопки «Назад» нет.
- Мобильная версия: viewport корректен, горизонтального скролла нет, HTML для Googlebot Smartphone и десктопа идентичен (паритет), cookie-плашка занимает ~19% высоты и не блокирует контент.
- Googlebot/Bing/Yandex получают то же содержимое, что и браузер (cloaking нет); HTML ≤ 822 КБ при лимите Googlebot 2 МБ, мета-теги в первых ~14 КБ.
- Статика /_next/static/* — Cache-Control public, max-age=31536000, immutable; шрифты/CSS/JS сжаты gzip.
- JSON-LD валиден на всех проверенных страницах (NewsArticle, Thing, FinancialService, BreadcrumbList, WebSite); NewsArticle содержит автора, изображение, headline.
- DNS сейчас согласован (оба NS → 79.132.142.7); llms.txt валиден; на проверенной статье (Aave) HTML-теги hreflang корректны: 8 реальных переводов с собственными слагами.

## Что не проверено и почему

- Полевые Core Web Vitals (LCP/INP/CLS по CrUX), Search Console (реальный статус индексации, отчёты «Soft 404»/«Alternate page», статистика обхода), GA4, DataForSEO, Moz — доступа нет; INP по лабораторным данным не оценивался (нужны реальные взаимодействия).
- Lab-замеры LCP/CLS сняты одним прогоном без троттлинга сети/CPU с моей машины — это ориентир, а не оценка CWV; детальные замеры — у специалиста по производительности.
- Лог-файлы сервера и реальное поведение Googlebot (частота обхода, ответы 5xx под нагрузкой) — недоступны.
- Отправлены ли sitemap-файлы, не объявленные в sitemap.xml (T-01), в GSC/Bing вручную — проверить нельзя; severity T-01 условная.
- Выборка: 111 URL со сканом метаданных (en 73, ru 16, kk 6, ar 5, de 3, zh 3, es 3, ko 2) и ~60 проб редиректов/кодов; глубокие шаблоны по локалям zh/ko/de/es/kk/ar проверены точечно, не сплошняком (ограничение: ≤3 запроса параллельно, без массового обхода).
- Глубокий разбор sitemap и hreflang не делался (зона других специалистов); в T-01/T-03/T-04 даны только технические факты, влияющие на краулинг и индексацию.
- TLS 1.0/1.1 на стороне сервера (клиентский openssl их не поддерживает), OCSP stapling, полный рейтинг SSL Labs / securityheaders.com.
- Отправка IndexNow не проверялась (запрещены действия, меняющие внешние сервисы); подтверждён только факт публикации файла ключа.
- Уязвимости самого Next.js/nginx по версии: версия Next.js не раскрыта, CVE-проверка невозможна; PHP-advisory из плагина (CVE-2026-109618/9) неприменим — признаков PHP нет.
- Hydration-ошибка #418 (по заметкам проекта связана с таймзоной календаря) в моих 12 рендерах в консоль не попала; не исключено, что проявляется только при определённой таймзоне/локали браузера.
- Поведение редиректа на / по геолокации/IP не проверялось (проверена только зависимость от Accept-Language и UA).
- Хосты api.theunum.io, go.theunum.io и pub-….r2.dev проверены только на robots.txt (404 везде — запретов нет), без аудита.
- Robots.txt оценивался собственной реализацией RFC 9309 (самый длинный матч, allow при равенстве), а не парсером Google.

## Передача другим специалистам

Sitemap (T-01, T-04: устаревшие lastmod, неподключённые файлы, 404 внутри, /news-sitemap.xml вне индекса); hreflang (T-03: заголовок Link против HTML, x-default); On-Page (T-05: description = название сущности, title обрезан на полуслове, непереведённые title в kk/es/ar «News | UNUM»); Performance (T-08, T-16: HTTP/1.1, 75 CSS, r2.dev, lab LCP/CLS); Schema (T-19).
