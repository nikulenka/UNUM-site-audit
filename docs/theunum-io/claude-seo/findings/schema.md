# Schema / Structured Data: theunum.io

Аудит по методологии claude-seo v2.5.0 (агент seo-schema, чеклисты schema-types.md, deprecated-types-2024-2026.md, quality gates). Дата прохода: 2026-11-03. Оценка: **58/100**. Находки: High: 1, Medium: 5, Low: 4, Info: 2.

Основание оценки: разметка серверная и валидная, статьи в EN размечены полно, но на русской локали по умолчанию у большинства свежих аналитических материалов в NewsArticle нет datePublished, на главной два конфликтующих WebSite без Organization, брокерская разметка ссылается на 404, а несколько шаблонов (pairs, exchanges, blog, de/zh/ko) несут только общий WebSite. Rich results из документации Google подтверждены вручную; Rich Results Test не запускался.

## Что реально есть на шаблонах (сырой HTML, en, 2026-11-03)

| Шаблон | Пример | JSON-LD |
|---|---|---|
| Главная | /en | WebSite (head) + WebSite (body, другое name) + BreadcrumbList из 1 элемента |
| Новость | /en/news/read/* | WebSite + NewsArticle + BreadcrumbList (3 звена) |
| Аналитика | /en/analysis/read/* | WebSite + NewsArticle + BreadcrumbList; на ru у 6 из 8 свежих нет datePublished |
| Тема | /en/news/topic/* | WebSite + CollectionPage + BreadcrumbList (volatility: только WebSite) |
| Монета | /en/coin/* | WebSite + Thing (additionalType Cryptocurrency) + BreadcrumbList |
| Пара | /en/pairs/* | только WebSite |
| Валюта | /en/currency/* | WebSite + WebPage + BreadcrumbList + FAQPage |
| Акция | /en/stock/* | WebSite + Thing (additionalType Corporation) + BreadcrumbList |
| Товар | /en/commodity/* | WebSite + WebPage + BreadcrumbList |
| Котировка | /en/quote/* | только WebSite (страница noindex) |
| Брокер | /en/ratings/brokers/* | WebSite + FinancialService (url на 404) + BreadcrumbList |
| Биржа | /en/ratings/exchanges/* | только WebSite |
| Конвертер, календарь, курсы, About | /en/tools/*, /en/about | WebSite + WebPage + BreadcrumbList |
| Автор | /en/authors/* | WebSite + Person + BreadcrumbList |
| Блог, поддержка | /en/blog, /en/support | только WebSite |
| Контакты | /en/contacts | 404 |
| de, zh, ko: главная, конвертер, брокеры, пары | /de, /zh/tools/converter | только WebSite |

JSON-LD присутствует в сыром HTML: сравнение render_page.py --mode never и --mode always для статьи Apple даёт идентичные 3 блока (1809 байт). Микроданных и RDFa нет.

## Что работает

- JSON-LD отдаётся в сыром серверном HTML: для статьи raw и rendered совпадают (3 блока, 1809 байт, render_page.py --mode never и --mode always), микроданных и RDFa нет, всё в одном формате JSON-LD.
- Все 216 блоков JSON-LD на 83 сохранённых страницах (ещё около 20 страниц проверены отдельными запросами) — валидный JSON (ошибок разбора 0), @context=https://schema.org, URL абсолютные (кроме mainEntityOfPage.@id), даты в ISO 8601 с указанием часового пояса (Z).
- NewsArticle на EN-страницах полный: headline, image, datePublished, dateModified, author (Person с url), publisher, inLanguage, articleSection; 12 из 12 свежих EN-материалов без пропусков.
- Размеры изображений для Article выше минимума Google (50 тыс. пикселей): наименьшее в выборке 480x270 = 129,6 тыс.; headline в EN-выборке не длиннее 82 символов.
- BreadcrumbList на статьях, coin, stock, currency, commodity, brokers, tools и about соответствует видимой навигации, position и name заполнены, URL звеньев отвечают 200.
- Запрещённые и устаревшие типы (HowTo, SpecialAnnouncement) не используются.

## Находки

### S-1 [High] В русскоязычных статьях аналитики в NewsArticle нет datePublished (6 из 8 свежих) и image (3 из 8)

**Что и почему важно.** В JSON-LD блоке NewsArticle у большинства свежих материалов /ru/analysis/read/* отсутствует datePublished, у части отсутствует и image, хотя на странице есть видимая дата публикации (тег time) и og:image. Для материала про Apple dateModified (2026-11-03T06:57:34.692Z) раньше видимого времени публикации (09:23 UTC), то есть данные ещё и противоречат друг другу. EN-версии: 12 из 12 свежих статей и новостей содержат оба поля, DE/ZH-версии той же статьи тоже. Важно, потому что /ru является локалью по умолчанию (корень сайта отвечает 308 на /ru, в том числе для User-Agent Googlebot без Accept-Language), а в документации Google для Article datePublished, dateModified и image входят в рекомендуемые свойства (обязательных нет): без них теряются дата в выдаче и привязка изображения.

**Доказательство.** curl 2026-11-03, JSON-LD NewsArticle без datePublished: https://theunum.io/ru/analysis/read/apple-naraschivaet-vyruchku-no-teryaet-marzhu-v-chem-risk-dlya-aktsiy (keys: dateModified=2026-11-03T06:57:34.692Z, нет datePublished и image; видимое время 2026-11-03T09:23:00Z; og:image 1200x675 есть), .../pochemu-neft-desheveet-i-kakie-faktory-opredelyat-tseny-do-kontsa-2026-goda (нет datePublished), .../chto-oktyabr-izmenil-na-kriptorynke-i-chego-zhdat-dalshe (нет), .../vzlom-binance-na-63-mlrd-poteryayut-li-investory-doverie-k-kriptovalyutam (нет datePublished и image), .../kak-iskusstvennyy-intellekt-i-energetika-perekraivayut-mirovuyu-ekonomiku (нет), .../kak-tokenizatsiya-dtcc-izmenit-rynok-tsennyh-bumag-i-kto-na-etom-zarabotaet (нет datePublished и image). Полные поля у .../kak-mastercard-visa-i-solana-mogut-izmenit-mezhdunarodnye-platezhi-s-pomoschyu и .../chto-mozhet-izmenit-dinamiku-aktsiy-dollara-i-bitcoin-2-6-noyabrya. Документация: developers.google.com/search/docs/appearance/structured-data/article (обязательных свойств нет; datePublished, dateModified, image, author рекомендованы).

**Рекомендация.** Брать datePublished из того же поля, что и видимый <time> (при пустом publishedAt использовать createdAt), image — из обложки статьи. Добавить проверку в CI/рендер: NewsArticle без datePublished или image, а также dateModified < datePublished считаются ошибкой. После исправления перепроверить 8 последних ru-материалов.

### S-2 [Medium] Два конфликтующих блока WebSite на главной и WebSite на каждой странице; нет og:site_name

**Что и почему важно.** На главных /en и /ru два блока WebSite: в head name="The UNUM" (url=https://theunum.io, SearchAction), в body name="UNUM — Financial Markets and Real-Time News" с publisher.name="TheUnum". В статьях publisher.name="UNUM", в title и H1 бренд пишется "UNUM". Head-блок WebSite с name "The UNUM" выводится на всех проверенных страницах (в seo.json на каждом из 353 шаблонов есть WebSite, в моей выборке он есть на всех 83 страницах), хотя Google требует WebSite для названия сайта только на главной странице. Google выбирает название сайта по нескольким сигналам (WebSite, og:site_name, title, заголовки), здесь они расходятся: "The UNUM", "UNUM", "TheUnum", в описании About — "Theunum". og:site_name на сайте отсутствует. Корень https://theunum.io/ отвечает 308 на локаль, а Google в документации говорит, что при редиректе название сайта берётся с целевой страницы.

**Доказательство.** https://theunum.io/en (два блока WebSite: name "The UNUM" и name "UNUM — Financial Markets and Real-Time News", publisher.name "TheUnum"); https://theunum.io/ru (то же); ART (publisher.name "UNUM", head-блок WebSite name "The UNUM"). Документация: developers.google.com/search/docs/appearance/site-names (WebSite structured data must be on the home page; учитываются og:site_name, title, заголовки).

**Рекомендация.** Оставить один блок WebSite только на главных страницах локалей (см. пример ниже): name="UNUM", alternateName=["The UNUM"], единый publisher через @id Organization. Убрать WebSite с внутренних страниц. Добавить <meta property="og:site_name" content="UNUM">. SearchAction можно убрать: по данным плагина он машиночитаем и не даёт sitelinks search box.

### S-3 [Medium] Нет самостоятельной сущности Organization: publisher задан обезличенно, логотип непригоден

**Что и почему важно.** Нигде на сайте нет Organization с logo, sameAs и contactPoint: в статьях publisher содержит только name и url. Ссылки на соцсети уже есть в шапке сайта (Telegram, X, Instagram, TikTok, YouTube), но в разметку не попадают. Единственный логотип /logo.png — белый знак на прозрачном фоне 954x348, на белом фоне он невидим, а Google для logo рекомендует проверять вид на белом фоне (минимум 112x112). Организационная разметка не обязательна (в документации Google нет обязательных свойств), поэтому это не ошибка, а упущенная возможность закрепить бренд-сущность.

**Доказательство.** https://theunum.io/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks: "publisher":{"url":"https://theunum.io","name":"UNUM","@type":"Organization"} без logo/sameAs; https://theunum.io/logo.png = 954x348 RGBA, 113 739 непрозрачных пикселей, из них 110 507 чисто белые, остальное прозрачное; ссылки на соцсети в шапке https://theunum.io/en (t.me/unumeng, x.com/unum_io и др.). Документация: developers.google.com/search/docs/appearance/structured-data/organization.

**Рекомендация.** Добавить Organization на главную (и на /about) по примеру ниже: name, alternateName, url, logo (подойдёт https://theunum.io/apple-touch-icon.png 180x180, чёрный квадрат с белым знаком, лучше отдельный квадратный логотип), sameAs из реальных официальных аккаунтов (ссылки из шапки EN-версии нужно подтвердить как официальные). В NewsArticle ссылаться на него через publisher.@id.

### S-4 [Medium] Страница автора и автор в статье называют человека по-разному, Person без деталей

**Что и почему важно.** В статьях author.name="Evgenia Sliv" с url /en/authors/zheka, а на самой странице автора title="Жека | UNUM", description="Жека" и JSON-LD Person name="Жека", при этом H1 на той же странице — "Evgenia Sliv". Аналогично /en/authors/kseniya-pivneva: title и Person name "Ксения Пивнева", в статье "Ksenia Pivneva". У Person нет image, jobTitle, sameAs, а description повторяет имя. Google в документации по Article просит, чтобы author.url вёл на страницу, однозначно идентифицирующую автора, и чтобы имя было согласованным.

**Доказательство.** https://theunum.io/en/authors/zheka: <title>Жека | UNUM</title>, JSON-LD {"@type":"Person","name":"Жека","description":"Жека"}, H1 "Evgenia Sliv"; https://theunum.io/en/authors/kseniya-pivneva: title "Ксения Пивнева | UNUM"; ART: author.name "Ksenia Pivneva".

**Рекомендация.** Привести Person.name, title и H1 страницы автора к одному написанию для локали, добавить реальное описание, фото и sameAs, разметить страницу как ProfilePage с mainEntity Person (пример ниже, сгенерирован плагином schema_generate.py profile).

### S-5 [Medium] FinancialService у брокеров ссылается на несуществующий URL (404)

**Что и почему важно.** На страницах /ratings/brokers/{slug} в JSON-LD FinancialService свойство url равно https://theunum.io/en/brokers/{slug}, а такого маршрута нет (HTTP 404); реальная страница живёт по /en/ratings/brokers/{slug}. Разметка есть на всех 42 страницах брокеров в seo.json (на 5 страницах списка /ratings/brokers стоит WebPage). Помимо url, блок содержит только name и description ("Social trading · Israel"), без mainEntityOfPage. Для брокерских страниц не нужно добавлять AggregateRating или Review: рейтинг составляется редакцией, а Google пишет, что рейтинги должны браться напрямую от пользователей и что для организаций и локальных бизнесов нельзя полагаться на оценки, составленные редакторами.

**Доказательство.** https://theunum.io/en/ratings/brokers/etoro: JSON-LD {"url":"https://theunum.io/en/brokers/etoro","name":"eToro","@type":"FinancialService","description":"Social trading · Israel"}; curl https://theunum.io/en/brokers/etoro = 404 (2026-11-03); на ru: "url":"https://theunum.io/ru/brokers/etoro". Документация: developers.google.com/search/docs/appearance/structured-data/review-snippet ("Ratings must be sourced directly from users").

**Рекомендация.** Заменить url на реальный адрес страницы (или на официальный сайт брокера, а страницу указать в mainEntityOfPage), добавить sameAs на официальные профили. Рейтинговую разметку (Review, AggregateRating) не добавлять.

### S-6 [Medium] Шаблоны pairs, exchanges, blog, support и часть topic несут только WebSite, хотя хлебные крошки на странице есть

**Что и почему важно.** На /pairs/*, /ratings/exchanges/*, /blog, /support и части /news/topic/* (10 из 49 в seo.json) в JSON-LD есть лишь общий WebSite, нет ни WebPage, ни BreadcrumbList, хотя в DOM присутствует <nav aria-label="breadcrumb"> (pairs, exchanges). То же на /de, /zh, /ko главных и на /{de,zh,ko}/tools/converter и /ratings/brokers/* (резервные метаданные без разметки). В выгрузке sitemap (extra/sitemap-sweep-live.json) это 325 URL /ratings/exchanges/*, 14 /pairs/*, 231 /news/topic/*. BreadcrumbList в документации Google требует itemListElement с position и name (item обязателен кроме последнего элемента); по данным плагина хлебные крошки показываются в выдаче только на десктопе.

**Доказательство.** Сырой HTML: https://theunum.io/en/pairs/btc-usd, /en/pairs/bnb-usd, /en/pairs/btc-usdt, /en/ratings/exchanges/gate-us, /en/ratings/exchanges/digital-x, /en/ratings/exchanges/edgex-spot, /en/news/topic/volatility, /en/blog, /en/support, /de, /zh/tools/converter, /de/ratings/brokers/etoro: единственный блок {"@type":"WebSite"}; у /en/pairs/btc-usd и /en/ratings/exchanges/gate-us в DOM есть nav aria-label="breadcrumb". Документация: developers.google.com/search/docs/appearance/structured-data/breadcrumb.

**Рекомендация.** Вывести для этих шаблонов тот же набор, что для остальных: WebPage (или CollectionPage) и BreadcrumbList, соответствующий видимой навигации; для de/zh/ko устранить причину резервных метаданных (см. раздел On-Page).

### S-7 [Low] NewsArticle: относительный @id, одно изображение на сторонней dev-ссылке, publisher без logo

**Что и почему важно.** Структура NewsArticle в целом корректна и отдаётся в сыром HTML (raw == rendered, JSON-LD серверный). Замечания: mainEntityOfPage.@id относительный ("/en/news/read/..."), тогда как чеклист требует абсолютных URL; image одна и ведёт на pub-*.r2.dev (см. раздел Images); publisher без logo (в актуальной документации Google publisher не входит в таблицу свойств Article, поэтому это Low); keywords на аналитике — до 12 фраз.

**Доказательство.** https://theunum.io/en/news/read/ikea-predstavila-sovmestnuyu-kollektsiyu-mebeli-s-brendom-xbox-iz-12-predmetov: "mainEntityOfPage":{"@id":"/en/news/read/ikea-...","@type":"WebPage"}, "image":"https://pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev/media/d2af84b6-86a9-4887-b130-acd54e67b387/desktop.webp".

**Рекомендация.** Сделать mainEntityOfPage.@id абсолютным, передавать image массивом (при наличии разных соотношений сторон 16x9, 4x3, 1x1) на собственном домене, publisher оформить через @id Organization.

### S-8 [Low] datePublished у старых EN-новостей — время массового импорта (2026-08-29 12:34:27–30 UTC)

**Что и почему важно.** У всех 7 проверенных EN-новостей со старыми (транслитерированными) slug datePublished попадает в окно в 4 секунды 2026-08-29T12:34:27–12:34:30Z, тогда как у RU-оригиналов даты разные (2026-08-27, разное время). Видимый <time> на странице совпадает с разметкой, поэтому расхождения между разметкой и контентом нет, но дата отражает момент загрузки перевода, а не публикации новости. Свежие EN-материалы (03.11.2026) датированы корректно и различно.

**Доказательство.** datePublished: /en/news/read/ikea-... 2026-08-29T12:34:30.538Z, /kompaniya-21shares-... 12:34:30.533Z, /microsoft-nachnet-... 12:34:30.392Z, /protokol-moonwell-... 12:34:29.301Z, /pravitelstvo-velikobritanii-... 12:34:29.898Z, /unstoppable-domains-... 12:34:28.891Z, /konsaltingovye-kompanii-... 12:34:27.698Z; RU: /ru/news/read/aws-i-nvidia-... 2026-08-27T11:29:58Z, /model-gpt-56-sol-... 2026-08-27T14:48:29Z.

**Рекомендация.** Если известна дата первой публикации оригинала, использовать её в datePublished (и в видимой дате), а момент перевода отражать в dateModified. Решение за редакцией; проверить, не вводит ли это читателя в заблуждение о свежести.

### S-9 [Low] Coin и stock размечены как Thing с текстовым additionalType; у stock description равен названию

**Что и почему важно.** Блок {"@type":"Thing","additionalType":"Cryptocurrency"} (coin) и {"@type":"Thing","additionalType":"Corporation"} (stock) синтаксически допустим (additionalType принимает Text или URL), но Cryptocurrency не является типом schema.org (по схеме schemaorg-current-https.jsonld не найден), а Thing не даёт ни одной функции в выдаче Google. У stock description совпадает с name ("API"). Rich-результатов для криптомонет и акций Google не предлагает, поэтому смысл разметки только в согласованности и привязке к сущности, не в расширенных сниппетах.

**Доказательство.** https://theunum.io/en/coin/bnb: {"url":"https://theunum.io/en/coin/bnb","name":"BNB","@type":"Thing","additionalType":"Cryptocurrency"}; https://theunum.io/en/stock/api: {"name":"API","@type":"Thing","description":"API","additionalType":"Corporation"}. Типы проверены по https://schema.org/version/latest/schemaorg-current-https.jsonld.

**Рекомендация.** Для stock использовать Corporation c tickerSymbol и реальным названием компании внутри about у WebPage; для coin оставить WebPage с about (пример ниже). Не добавлять Product/Offer, FinancialProduct и подобное ради rich results: подтверждения эффекта в документации Google и плагина нет.

### S-10 [Low] Главная: BreadcrumbList из одного элемента

**Что и почему важно.** На главных страницах локалей выводится BreadcrumbList с единственным элементом Home, который не несёт информации о пути.

**Доказательство.** https://theunum.io/en: BreadcrumbList itemListElement=[{position:1,name:"Home",item:"https://theunum.io/en"}]; https://theunum.io/ru: [{position:1,name:"Главная"}].

**Рекомендация.** Убрать BreadcrumbList с главной.

### S-11 [Info] FAQPage на /currency/*: Google не показывает FAQ rich results (с 7 мая 2026)

**Что и почему важно.** На страницах /currency/{pair} в en, ru и de есть FAQPage из двух автогенерируемых вопросов (текущий курс и диапазон). Вопросы видны на странице в аккордеоне, а дословных ответов из разметки ("The current USD/EUR exchange rate is 0.893304.") в тексте main сырого HTML я не нашёл (ответы, судя по всему, монтируются при раскрытии). Google отключил FAQ rich results для всех сайтов 7 мая 2026, поэтому разметка не даёт эффекта в выдаче Google; польза для ИИ-поиска не подтверждена. В zh-версии FAQPage отсутствует (непоследовательность шаблона).

**Доказательство.** https://theunum.io/en/currency/usd-eur, /ru/currency/usd-eur, /de/currency/usd-eur: FAQPage с вопросами "What is the current USD/EUR exchange rate?" и "What is the range for USD/EUR?"; https://theunum.io/zh/currency/usd-eur: FAQPage нет. Источник по FAQ: правила плагина claude-seo (quality gates) со ссылкой на developers.google.com/search/updates.

**Рекомендация.** Не удалять только из-за отмены rich results и не добавлять новую ради выдачи. Если разметка остаётся, держать её синхронной с видимым текстом; для реальных пользовательских вопросов использовать QAPage.

### S-12 [Info] Что не рекомендуется добавлять (решения по типам)

**Что и почему важно.** HowTo и SpecialAnnouncement не рекомендуются (выведены из rich results). Новый FAQPage не рекомендуется (см. выше). Review и AggregateRating на брокерах и биржах не добавлять: рейтинг редакционный (документация Google: оценки должны исходить от пользователей). Event для экономического календаря не подходит: rich result по Event допустим только для событий в физическом месте, доступных публике (данные плагина с 2025-06-05). Product и Offer для монет, валютных пар и акций неприменимы.

**Доказательство.** Правила плагина: skills/seo/references/schema-types.md, skills/seo-schema/references/deprecated-types-2024-2026.md; Google: developers.google.com/search/docs/appearance/structured-data/review-snippet.

**Рекомендация.** Приоритет разметки: исправить NewsArticle в ru, оформить Organization и единый WebSite, добавить BreadcrumbList на оставшиеся шаблоны, привести в порядок Person и ссылку FinancialService.

## Примеры корректного JSON-LD

Примеры собраны на реальных данных страниц. Значения вне страницы (например sameAs) нужно подтвердить: sameAs взят из ссылок подвала EN-страницы, logo указывает на существующий https://theunum.io/apple-touch-icon.png (180x180, подходит как минимум по размеру, лучше заменить отдельным квадратным логотипом), image пока ведёт на r2.dev и должен быть заменён после переноса на собственный домен. Все четыре блока проходят json.loads.

### 1. Главная (/en): Organization и один WebSite

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://theunum.io/#organization",
      "name": "UNUM",
      "alternateName": [
        "The UNUM",
        "theunum.io"
      ],
      "url": "https://theunum.io/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://theunum.io/apple-touch-icon.png",
        "width": 180,
        "height": 180
      },
      "sameAs": [
        "https://t.me/unumeng",
        "https://x.com/unum_io",
        "https://www.instagram.com/theunum_io",
        "https://www.tiktok.com/@theunum.io_eng",
        "https://www.youtube.com/@theunum.io_ENG"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://theunum.io/#website",
      "name": "UNUM",
      "alternateName": [
        "The UNUM"
      ],
      "url": "https://theunum.io/",
      "inLanguage": "en",
      "publisher": {
        "@id": "https://theunum.io/#organization"
      }
    }
  ]
}
```

### 2. Статья (/en/analysis/read/*): NewsArticle и BreadcrumbList

Последний элемент BreadcrumbList без item допустим (в документации Google item не обязателен у последнего звена). Если у статьи есть вариации изображения 16x9, 4x3 и 1x1, передавать их массивом в image.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NewsArticle",
      "@id": "https://theunum.io/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks#article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://theunum.io/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks"
      },
      "url": "https://theunum.io/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks",
      "headline": "Apple Increases Revenue but Loses Margin: What’s the Risk for Stocks",
      "description": "Apple is increasing revenue, but expensive memory may reduce device profitability.",
      "image": [
        "https://pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev/media/bdcce6c1-18fd-408d-884c-ee88d42dd218/large.webp"
      ],
      "datePublished": "2026-11-03T09:23:00.000Z",
      "dateModified": "2026-11-03T09:23:00.161Z",
      "author": [
        {
          "@type": "Person",
          "name": "Ksenia Pivneva",
          "url": "https://theunum.io/en/authors/kseniya-pivneva"
        }
      ],
      "publisher": {
        "@id": "https://theunum.io/#organization"
      },
      "inLanguage": "en",
      "articleSection": "Companies"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://theunum.io/en"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Analysis",
          "item": "https://theunum.io/en/analysis"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Apple Increases Revenue but Loses Margin: What’s the Risk for Stocks"
        }
      ]
    }
  ]
}
```

### 3. Монета (/en/coin/bnb): WebPage и BreadcrumbList

Для монет, акций и валютных пар Google не предлагает rich results, поэтому разметка нужна для согласованности, а не для расширенного сниппета. Текст в name и description должен совпадать с видимым title и описанием страницы после правки шаблона.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://theunum.io/en/coin/bnb#webpage",
      "url": "https://theunum.io/en/coin/bnb",
      "name": "BNB price, chart and latest news | UNUM",
      "description": "BNB is the native token of the BNB Chain ecosystem and Binance-related products.",
      "inLanguage": "en",
      "isPartOf": {
        "@id": "https://theunum.io/#website"
      },
      "about": {
        "@type": "Thing",
        "name": "BNB",
        "description": "BNB is the native token of the BNB Chain ecosystem and Binance-related products."
      },
      "breadcrumb": {
        "@id": "https://theunum.io/en/coin/bnb#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://theunum.io/en/coin/bnb#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://theunum.io/en"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Markets",
          "item": "https://theunum.io/en/quotes/crypto"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "BNB"
        }
      ]
    }
  ]
}
```

### 4. Автор (/en/authors/{slug}): ProfilePage

Сгенерировано плагином (schema_generate.py profile --name "Ksenia Pivneva" --url ... --works-for UNUM), затем worksFor заменён ссылкой на общую Organization. Добавить image, jobTitle, description и sameAs можно только из реальных данных об авторе.

```json
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "url": "https://theunum.io/en/authors/kseniya-pivneva",
  "mainEntity": {
    "@type": "Person",
    "name": "Ksenia Pivneva",
    "url": "https://theunum.io/en/authors/kseniya-pivneva",
    "worksFor": {
      "@id": "https://theunum.io/#organization"
    }
  }
}
```

## Что не проверено

- Google Rich Results Test, Schema.org Validator и отчёты Search Console (Enhancements, Discover) не запускались: требования сверены вручную с документацией Google, фактическое получение rich results не подтверждено.
- Для es, kk, ar, ko JSON-LD смотрел только по типам в seo.json и по 1 странице ko; полной проверки полей по этим локалям нет.
- Не проверял, получает ли Googlebot (по User-Agent) тот же JSON-LD: запросы шли с User-Agent seo-audit-claude и Accept-Language: en.
- Не проверялись /events/economic/{uuid}, /company/{slug}, /analysis/{категория}, /brokers/type/*, страницы тегов и пагинация на наличие и качество разметки.
- WebApplication для конвертера не оценивал как rich result: требования Google к SoftwareApplication (цена, оценки) не сверял; без оценок такой rich result не ожидается.
- Требования Google к Person и ProfilePage сверял через правила плагина, а не по отдельной странице документации.
- Количество NewsArticle без datePublished во всём ru-архиве неизвестно: проверено 8 свежих материалов /ru/analysis/read/ и 4 материала /ru/news/read/.

## Источники

Google Search Central: structured-data/article, structured-data/breadcrumb, structured-data/organization, structured-data/review-snippet, appearance/site-names, appearance/google-discover (прочитаны 2026-11-03). Плагин claude-seo v2.5.0: schema-types.md, deprecated-types-2024-2026.md. Типы schema.org сверены по schemaorg-current-https.jsonld.
