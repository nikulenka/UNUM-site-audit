# On-Page SEO: theunum.io

Аудит по методологии claude-seo v2.5.0 (skill seo-page, quality-gates.md). Дата прохода: 2026-11-03. Оценка: **45/100**. Находки: High: 3, Medium: 5, Low: 3, Info: 1.

Основание оценки: у статей и аналитики структура, canonical и заголовки в порядке, но title новостей обрезан на полуслове (82%), у es, kk, ar метаданные статичных страниц остались английскими, у de, zh, ko сработал резервный title "UNUM" без description, страницы stock сведены к тикеру, а описания currency и pairs содержат ошибки подстановки.

## Методика

Сырой HTML около 90 страниц (en по ~3 на шаблон: главная, news/read, analysis/read, news/topic, coin, pairs, currency, stock, commodity, quote, brokers, exchanges, tools, about, authors, списки; ru, de, zh: главная, статьи, coin, converter, brokers, pairs, currency, commodity, stock), данные seo.json (353 страницы, 5 локалей) и extra/seo-live-sample.json (272 страницы), метрики по title, description, заголовкам, ссылкам и canonical разобраны парсером (BeautifulSoup) и плагином (parse_html.py, metadata_template.py). Часть выводов по локалям de, zh, ko подтверждена живыми запросами.

## Что работает

- Каждая проверенная индексируемая страница (83 страницы со статусом 200) имеет самоссылающийся canonical (у noindex-шаблона /quotes/* canonical уводит на /quote/*.INDX), совпадающий с адресом; html lang и dir выставлены (ar — rtl); Lighthouse SEO = 100 на 10 из 10 страниц.
- На индексируемых шаблонах ровно один H1 (исключение: мягкие 404 с двумя H1 и noindex); аналитика имеет содержательную иерархию (10–12 H2, оглавление), текст 3000–4600 слов.
- Meta description у новостей в основном укладывается в 120–160 символов (медиана 150 по 129 новостям seo.json; у семи проверенных EN-новостей 111–157), title аналитики и новостей не длиннее 59 символов.
- ru-метаданные полные и локализованные на главной, currency, commodity, brokers, статьях; de, zh также корректны на статьях, commodity и currency.
- Хлебные крошки (nav aria-label="breadcrumb") на 44 из 48 EN-страниц; внутренние анкоры осмысленные (пустых и общих "read more" нет); внешние ссылки с noopener, партнёрские с rel="sponsored".
- Открытые графы и карточки Twitter на всех страницах содержат title, description, image, url; og:image:alt присутствует; у статей og:type=article.

## Находки

### O-1 [High] Метаданные статичных страниц не локализованы: es, kk, ar отдают английские title и description, de, zh, ko — резервный title "UNUM" без description

**Что и почему важно.** Для es, kk, ar все 22 из 22 статичных страниц в seo.json имеют title и description, идентичные английским (например "Currency converter | UNUM" и "Convert crypto and fiat amounts." на странице с H1 "Conversor cripto" / "Криптоконвертер" / "محوّل العملات الرقمية"). Для de, zh, ko главная и все проверенные статичные страницы (/tools/converter, /analysis на ko, /ratings/brokers/etoro, /pairs/btc-usd) получают резервные метаданные: title "UNUM" или только название сущности без бренда, description отсутствует, robots и hreflang отсутствуют, JSON-LD только WebSite. Описания страниц /coin/* на es, de, zh, ko написаны по-английски ("BNB is the native token..."). Следствие: выдача на этих языках покажет чужой язык или пустой сниппет. seo.json фиксирует 52 дубля title и 27 дублей description: их дают непереведённые статичные страницы es, kk, ar ("Currency converter | UNUM" ×4 и др.) и резервный title "UNUM" (28 страниц: 19 мягких 404 новостей, 5 blog, 2 news, login, register). Полноценные локализованные метаданные у ru, en и у динамических материалов (статьи, commodity, currency). Часть находки пересекается с отчётами Technical и hreflang, здесь взята со стороны on-page.

**Доказательство.** Живой запрос 2026-11-03: https://theunum.io/de, /zh, /ko: <title>UNUM</title>, нет meta description; /de/tools/converter, /zh/tools/converter, /ko/tools/converter: то же (H1 "Kryptowährungsumrechner", "加密货币转换器", "암호화폐 변환기"); /es/tools/converter, /kk/tools/converter, /ar/tools/converter: <title>Currency converter | UNUM</title>, description "Convert crypto and fiat amounts."; /es/coin/bnb, /de/coin/bnb, /zh/coin/bnb, /ko/coin/bnb: description "BNB is the native token of the BNB Chain ecosystem..."; /de/pairs/btc-usd: title "BTC/USD", description отсутствует; /de/ratings/brokers/etoro: title "eToro"; /ko/analysis: title "UNUM", description отсутствует. seo.json: 22/22 статичных страниц ar, es, kk совпадают с EN, byRule duplicate-title 52, duplicate-description 27.

**Рекомендация.** Добавить переводы title и description для всех статичных страниц и шаблонов в es, kk, ar, de, zh, ko; для de/zh/ko устранить откат на пустой шаблон (скорее всего отсутствует словарь метаданных локали). Добавить в CI проверку: title и description не равны английским для не-en локалей и не равны голому "UNUM".

### O-2 [High] Заголовок title у статей обрезан на полуслове (82% новостей) и оканчивается предлогом

**Что и почему важно.** Title формируется из H1 с обрезкой до ~50–59 символов по границе слова без многоточия, после чего добавляется " | UNUM". В результате title теряет смысл, а полный заголовок остаётся только в H1 и og:title. По seo.json у 106 из 129 страниц /news/read/* (82%) title является началом H1. Примеры: "Apple Increases Revenue but Loses Margin: What’s the | UNUM" (H1 заканчивается "Risk for Stocks"), "IKEA Unveils 12-Piece Joint Furniture Collection | UNUM" (потеряно "with Xbox Brand"), "Fed, ECB, and OPEC+: What Will Drive the Markets | UNUM" (потеряно "from October 5–11"). По правилам плагина длина title 30–60 соблюдена (все 59 и меньше), но качество нарушено: заголовок новостной статьи — главный on-page сигнал и основной элемент сниппета.

**Доказательство.** ART: <title>Apple Increases Revenue but Loses Margin: What’s the | UNUM</title>, H1 "Apple Increases Revenue but Loses Margin: What’s the Risk for Stocks"; /en/news/read/ikea-predstavila-sovmestnuyu-kollektsiyu-mebeli-s-brendom-xbox-iz-12-predmetov: title (55) "IKEA Unveils 12-Piece Joint Furniture Collection | UNUM"; /en/analysis/read/fed-ecb-opec-what-will-drive-markets-from-october-5-11: "Fed, ECB, and OPEC+: What Will Drive the Markets | UNUM"; /ru/news/read/...: "IKEA представила совместную коллекцию мебели с | UNUM". seo.json (353 страницы): 106 из 129 news/read.

**Рекомендация.** Использовать полный заголовок статьи (Google сам усечёт по ширине в пикселях), либо завести отдельное поле SEO-title до 60 символов, написанное редактором; не резать на механической границе. Бренд в конце оставить.

### O-3 [High] Страницы /stock/*: title, description и H1 — только тикер, шаблонный текст, новости подбираются по строке тикера

**Что и почему важно.** На /en/stock/{ticker} title равен "API | UNUM" (10 символов), description "API" (3 символа), H1 "API"; в JSON-LD description также "API". Название компании не указано нигде. Основной текст — шаблон ("API (API) is a market page for this stock, combining a quote, price performance, and chart in one place..."), а блок "News" заполнен материалами, найденными по строке тикера: на странице stock/api это OpenAI GPT-6.1 Terra и zkAPI от Ethereum, не имеющие отношения к эмитенту. Страница тонкая (596 слов, из них шаблон и чужие новости), а по черновику content-аудита доля общего шаблонного текста между страницами /coin/* и /stock/* — 86–100%. Такие страницы выигрывают меньше всего по запросам "{компания} акции".

**Доказательство.** https://theunum.io/en/stock/api: <title>API | UNUM</title>, meta description "API", H1 "API", в тексте "API (API) is a market page for this stock...", блок News: "OpenAI Update: GPT-6.1 Terra with Eternal Discount", "Ethereum launched zkAPI for private API payments on the mainnet"; https://theunum.io/en/stock/bip: title "BIP | UNUM", description "BIP"; https://theunum.io/en/stock/mufg: "MUFG | UNUM", "MUFG"; одинаково на /ru/stock/api, /de/stock/api, /zh/stock/api.

**Рекомендация.** Включить название компании и биржу в title, H1 и description (например "{Company} ({TICKER}) stock price, chart and news | UNUM"), подбирать новости по идентификатору эмитента, а не по подстроке тикера; страницы без данных или без собственного контента закрыть noindex.

### O-4 [Medium] Слишком короткие title и description у coin, brokers, exchanges, topic, tools (не проходят гейты плагина 30–60 и 120–160 символов)

**Что и почему важно.** Медианы по seo.json: coin title 14 / description 83 символа ("BNB | UNUM"; title короче 30 у 13 из 14, description короче 120 у 13 из 14), brokers title 15 / description 22 (title короче 30 и description короче 120 у 42 из 42; "eToro | UNUM", "Social trading · Israel"), topic title 13 / description 6 (description повторяет название темы: "Mining"), tools title 24 / description 30 ("Upcoming macroeconomic events."). Для /ratings/exchanges/* в живой выборке title "Gate US" (7 символов), "Digital X", "edgeX Spot", description "Spot · South Korea" (18 символов), у всех трёх проверенных бренд " | UNUM" отсутствует. Для запросов вида "BNB price", "eToro review", "Gate US exchange" заголовок не содержит ни слова с интентом.

**Доказательство.** seo.json byTemplate: coin/* title min/med/max 10/14/57, desc 71/83/152; ratings/brokers 10/15/26 и 17/22/41; news/topic 3/13/23 и 0/6/14; tools/* 17/24/30 и 20/30/37. Живые страницы: https://theunum.io/en/coin/bnb (title "BNB | UNUM"), /en/ratings/brokers/etoro ("eToro | UNUM", "Social trading · Israel"), /en/ratings/exchanges/gate-us (title "Gate US"), /en/news/topic/mayning (описание "Mining"), /en/about (title "About us", description "About Theunum platform").

**Рекомендация.** Ввести шаблоны с интентом и данными: "{Name} price, chart and news | UNUM" (coin), "{Broker} review: fees, platforms, rating | UNUM", "{Exchange} review: fees, regulation, safety | UNUM"; description 120–160 символов, написанный под страницу; для topic формировать description из контента темы.

### O-5 [Medium] Описания /currency/*: сломанная строка "0.893304.0.893304–0.897399." (en, ru, zh), у pairs — 8-значные цены и пустая цена

**Что и почему важно.** В английской, русской и китайской версиях meta description, og:description, twitter:description и WebPage.description содержат склейку "0.893304.0.893304–0.897399.": пропущена подпись диапазона, которая в немецкой версии есть ("Tagesbereich:"). В sitemap это сотни страниц (в выгрузке extra/sitemap-sweep-indexed.json 810 URL /currency/*). В описаниях /pairs/* вставлены сырые числа с 8 знаками ("live quote 77,663.7741289 (0.85%)"), которые меняются при каждом запросе, а у /en/pairs/btc-usdt цена пропущена ("live quote (0.87%)").

**Доказательство.** https://theunum.io/en/currency/usd-eur: <meta name="description" content="Live USD/EUR (US Dollar / Euro) exchange rate: 0.893304.0.893304–0.897399. Quotes, performance and reference data for the currency pair.">; https://theunum.io/ru/currency/usd-eur: "…0.895013.0.894882–0.897399…"; https://theunum.io/de/currency/usd-eur: "…0.893304. Tagesbereich: 0.893304–0.897399."; https://theunum.io/en/pairs/btc-usd: "live quote 77,663.7741289 (0.85%)"; https://theunum.io/en/pairs/btc-usdt: "live quote (0.87%), market cap 1.56T".

**Рекомендация.** Исправить строку локализации (добавить подпись "Daily range:" в en, ru, zh), округлять цены до разумной точности и подставлять fallback, если цена недоступна.

### O-6 [Medium] Commodity-страницы: H1 — биржевой код ("ALI", "KC", "NG"), а title и описание говорят о товаре

**Что и почему важно.** На /commodity/* H1 равен тикеру фьючерса и не совпадает с title ("Aluminum - price, quotes, and trading | UNUM", "Coffee Arabica price | UNUM"); H1 не содержит названия товара и интента. Контент при этом различается сильно: у aluminium 2649 слов и подробная структура H2/H3, у coffee 165 слов, у Henry Hub 15 H2 и 17 H3 с короткими абзацами. У aluminium og:image — иконка 56x56 (og:image:width 56), у Henry Hub og:image — тоже файл 56x56 (mobile.webp) с r2.dev и без объявленных размеров.

**Доказательство.** https://theunum.io/en/commodity/aluminium: H1 "ALI", og:image .../media/5b1ba221-4ba0-4f40-9476-ef670472845b/..., og:image:width 56; https://theunum.io/en/commodity/coffee: H1 "KC", 165 слов в main; https://theunum.io/en/commodity/henry-hub-natural-gas: H1 "NG".

**Рекомендация.** Сделать H1 названием товара ("Aluminum price"), тикер вынести в подзаголовок; довести тонкие страницы до сопоставимого объёма или не индексировать; для og:image использовать полноценную карточку.

### O-7 [Medium] Внутренняя перелинковка: ссылки EN-статей ведут на /ru/, страницы pairs изолированы, у новостей нет блока связанных материалов

**Что и почему важно.** (1) В тексте EN-аналитики часть ссылок ведёт на русские версии: Apple — 4 из 31 внутренних ссылок в main (включая /ru/coin/apple-2 с анкором "Apple"), oil — 3 из 29, high-rates — 1 из 7; fed-ecb — 0. (2) На /pairs/* в main всего 3 ссылки (главная, /quotes, /pairs), нет ссылок на карточку монеты /coin/btc, связанные пары, новости или конвертер. (3) В /news/read/* нет блока связанных статей: после текста идёт блок "Popular news" (H2) с общими материалами, в аналитике есть "Related articles". (4) Позитивно: хлебные крошки (nav aria-label="breadcrumb") есть на 44 из 48 проверенных EN-страниц (нет на главной, двух страницах авторов и /blog), пустых и общих анкоров ("read more", "here") в моей выборке нет, на статьях есть ссылки на автора и 5 тематических страниц.

**Доказательство.** https://theunum.io/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks: <a href="/ru/coin/apple-2">Apple</a> и 3 ссылки вида https://theunum.io/ru/news/read/eksportnaya-tsena-mikroshem-operativno...; https://theunum.io/en/analysis/read/what-will-happen-oil-prices-amid-middle-east-conflict-us-sanctions: https://theunum.io/ru/quotes/commodities и 2 ссылки на /ru/analysis/read/...; https://theunum.io/en/pairs/btc-usd: main-ссылки {/en, /en/quotes/..., /en/pairs}; https://theunum.io/en/news/read/ikea-...: H2 "Popular news", H3 "Markets".

**Рекомендация.** Автоссылки должны вести на версию текущей локали и на сущности, соответствующие анкору (Apple как компания, а не мем-токен); на pairs добавить ссылки на монету, связанные пары и конвертер; в новостях заменить "Popular news" на релевантные по теме материалы.

### O-8 [Medium] Контакты: /en/contacts отдаёт 404 при наличии в sitemap, /support — резервные метаданные

**Что и почему важно.** Страница контактов, которую ждут пользователи и сигналы доверия, не работает: /en/contacts и /ru/contacts возвращают 404, а /en/contacts присутствует в sitemap-en-static-1.xml; /ru/kontakty перенаправляет 308 на /ru/support. Страница /en/support отдаёт HTTP 200 с title "UNUM", без description и с единственным WebSite в JSON-LD (резервный шаблон). Рекомендованный плагином ContactPage не используется.

**Доказательство.** curl: https://theunum.io/en/contacts = 404; /ru/contacts = 404; /ru/kontakty = 308 → /ru/support; https://theunum.io/en/support: <title>UNUM</title>, meta description отсутствует, JSON-LD только WebSite; extra/sitemap-sweep-indexed.json: sitemap-en-static-1.xml содержит https://theunum.io/en/contacts со статусом 404.

**Рекомендация.** Убрать /contacts из sitemap или создать страницу, выбрать одну страницу контактов с полным title/description и ContactPage, на /support добавить метаданные.

### O-9 [Low] URL: у старых EN-новостей slug — транслит русского заголовка; тематические slug отдаются через 308

**Что и почему важно.** У всех 26 EN-новостей из seo.json slug совпадает со slug русской версии, то есть это транслит русского заголовка ("ikea-predstavila-sovmestnuyu-kollektsiyu-mebeli-s-brendom-xbox-iz-12-predmetov"), хотя заголовок и текст английские; у новых материалов уже английские slug ("tom-lee-calls-binance-hack-constructive-ethereum"). В sitemap остаются топики с транслитом: /en/news/topic/mayning отвечает 308 на /en/news/topic/mining.

**Доказательство.** seo.json: 26 из 26 en news/read имеют slug равный ru-slug (по hreflang); curl -I https://theunum.io/en/news/topic/mayning = 308 → https://theunum.io/en/news/topic/mining; пример нового slug: https://theunum.io/en/news/read/tom-lee-calls-binance-hack-constructive-ethereum.

**Рекомендация.** Для английских страниц хранить английский slug, при смене оставлять 301/308 со старого; в sitemap и внутренних ссылках использовать только конечный URL.

### O-10 [Low] Бренд в title и текстах пишется по-разному, а у ряда шаблонов суффикс отсутствует

**Что и почему важно.** Суффикс " | UNUM" есть не везде: без него title у /pairs/* ("BTC/USD: price, chart and performance"), /ratings/exchanges/* ("Gate US"), /blog, /news/topic/volatility, /en/about ("About us"), политик (cookie-policy, personal-data-policy). Название бренда: "UNUM" (title, H1), "The UNUM" (WebSite), "TheUnum" (publisher главной), "Theunum" (description About). H1 главной — просто "UNUM" без ключевых слов (при том что title "UNUM — Financial Markets and Real-Time News" содержит их).

**Доказательство.** https://theunum.io/en/pairs/btc-usd (title 37 символов без бренда), /en/ratings/exchanges/gate-us ("Gate US"), /en/about ("About us" и description "About Theunum platform"), /en (H1 "UNUM"); seo.json: personal-data-policy 5 из 5 и cookie-policy 4 из 4 без суффикса бренда.

**Рекомендация.** Единый шаблон title ("{Страница} | UNUM") для всех шаблонов, единое написание бренда, H1 главной сделать описательным или добавить под ним подзаголовок.

### O-11 [Low] Иерархия заголовков: в новостях тело без подзаголовков, у About и топиков нет H2, на /en/analysis нарушен порядок

**Что и почему важно.** В новостной статье (≈500 слов) единственный H2 — это блок "Popular news", в теле подзаголовков нет; /en/about (174 слова) и /en/news/topic/* без H2; Lighthouse по /en/analysis не проходит heading-order (score 0). В аналитике иерархия хорошая (10–12 H2 с содержательными названиями, оглавление "Contents"). H1 на проверенных индексируемых страницах один (кроме мягких 404, которые отдают 2 H1 и noindex).

**Доказательство.** https://theunum.io/en/news/read/ikea-predstavila-sovmestnuyu-kollektsiyu-mebeli-s-brendom-xbox-iz-12-predmetov: H1, H2 "Popular news", H3 "Markets"; https://theunum.io/en/about: H1 "About", 0 H2; lighthouse/en_analysis.json: heading-order score 0.

**Рекомендация.** Ввести H2 в тело новостей, дополнить About и топики текстом с подзаголовками, исправить порядок заголовков на /en/analysis.

### O-12 [Info] Пересечения с другими отчётами: hreflang в заголовке Link против HTML, soft-404 по перекрёстным slug, noindex у quote/*

**Что и почему важно.** Подтверждено независимо, оформлено в отчётах Technical и Sitemap/hreflang. HTTP-заголовок Link отдаёт hreflang на 8 локалей и x-default без префикса локали (https://theunum.io/analysis/read/..., 308 на /ru/...), а HTML содержит 3 записи; для статей с локализованными slug URL-цели из заголовка (например /en/analysis/read/apple-naraschivaet-...) отвечают HTTP 200 со страницей NotFound (title "UNUM", noindex, H1 "404"). Шаблон /quote/* отдаёт noindex, nofollow, title на русском на EN-локали ("Расчётная цена одного пая...") и без description; /en/quotes/AKAIA из sitemap — 200, noindex, canonical на /en/quote/AKAIA.INDX.

**Доказательство.** curl -D - https://theunum.io/ru/analysis/read/apple-naraschivaet-vyruchku-no-teryaet-marzhu-v-chem-risk-dlya-aktsiy: Link: <https://theunum.io/analysis/read/apple-naraschivaet-...>; rel="alternate"; hreflang="x-default"; https://theunum.io/en/analysis/read/apple-naraschivaet-vyruchku-no-teryaet-marzhu-v-chem-risk-dlya-aktsiy = 200, <title>UNUM</title>, <meta name="robots" content="noindex, follow"/>, H1 404; https://theunum.io/en/quote/AKAIA.MOEX: robots noindex, nofollow, русский title.

**Рекомендация.** Решения принимаются по отчётам Technical и hreflang; в рамках on-page: убрать noindex-страницы из sitemap и локализовать title страниц quote.

## Что не проверено

- Выборка небольшая: по ~3 страницы шаблона на en и по 1–3 шаблона на ru, de, zh; ko, es, kk, ar оценивались по seo.json (5 локалей) и точечным запросам.
- Реальная выдача Google (как переписываются title), Search Console (CTR, покрытие, запросы), позиции и интент по ключевым словам не проверялись.
- Плотность и естественность ключевых слов, читаемость (Flesch), E-E-A-T и фактическая точность текстов не оценивались (зона content-аудита).
- Не проверялись страницы /events/economic/*, /company/*, /brokers/type/*, пагинация и внутренний поиск /search.
- Не проверена полная карта внутренних ссылок (кто на что ссылается, сироты); анализировался только состав ссылок на выбранных страницах.
- Title и description в ar, kk, es статей оценивались по seo.json (длины и дубли), а не по чтению текстов.
- Все запросы шли с User-Agent seo-audit-claude и Accept-Language: en; при Googlebot UA главная уходит на /ru, содержимое для Googlebot отдельно не сверялось.
- Динамические цены в описаниях pairs и currency сняты в момент запроса (2026-11-03 около 19:00 UTC) и меняются.

## Источники

Правила плагина claude-seo: skills/seo-page/SKILL.md, skills/seo/references/quality-gates.md (title 30–60, description 120–160, внутренние ссылки); Google Search Central: structured-data/breadcrumb, appearance/google-discover.
