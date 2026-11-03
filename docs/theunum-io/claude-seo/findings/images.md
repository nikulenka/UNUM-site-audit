# Images: theunum.io

Аудит по методологии claude-seo v2.5.0 (skill seo-images). Дата прохода: 2026-11-03. Оценка: **55/100**. Находки: High: 1, Medium: 6, Low: 2.

Основание оценки: форматы и разметка hero сделаны грамотно (WebP, picture, fetchpriority=high у обложки, CLS в норме, alt у всех img), но все медиа лежат на dev-адресе r2.dev, общая картинка соцсетей невидима и не соответствует заявленным размерам, обложки статей в основном меньше рекомендаций Google для Discover, LCP на всех шаблонах занимает рекламный баннер с низким приоритетом, а миниатюры весят в разы больше нужного.

## Методика

Сырой HTML около 90 страниц (en, ru, de, zh), рендеры Playwright (Chromium из окружения плагина) для 8 страниц на 1440x900 и 4 на 390x844 с измерением naturalWidth, отображаемых размеров и LCP через PerformanceObserver, загрузка и измерение около 40 файлов изображений (Pillow), 10 отчётов Lighthouse (reports/theunum-io/lighthouse), сверка с документацией Google и Cloudflare.

## Что работает

- Современные форматы: все редакционные картинки и баннеры в WebP, вес типичных изображений невелик (обложки статей 5–193 КБ, hero на странице IKEA 25 КБ); Lighthouse modern-image-formats замечает только PNG-иконки CoinGecko (≈43 КиБ).
- Hero статьи сделан корректно: <picture> с source по ширине (desktop/tablet/mobile), loading="eager", fetchpriority="high", decoding="async"; нижние иллюстрации и карточки loading="lazy".
- Все теги <img> в выборке (879 на 73 страницах) имеют атрибут alt; описательные alt у обложек и иллюстраций статей (Apple), og:image:alt присутствует на всех проверенных страницах.
- Заявленные og:image:width и height у 18 из 18 обложек статей совпадают с реальными размерами файлов; image в JSON-LD совпадает с og:image и с hero-картинкой.
- CLS в Lighthouse 0,001–0,038 на 10 страницах, аудиты unsized-images, image-aspect-ratio, image-size-responsive и lcp-lazy-loaded проходят (score 1): размеры резервируются стилями.
- Кеш картинок: Cache-Control public, max-age=31536000, immutable; для логотипов брокеров используется Next/Image с srcset.

## Находки

### I-1 [High] Все медиа (обложки статей, баннеры, og:image и image в JSON-LD) раздаются с публичного dev-адреса Cloudflare R2

**Что и почему важно.** Все редакционные изображения и рекламные баннеры лежат на pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev. Cloudflare в документации пишет, что доступ через r2.dev ограничен по частоте запросов и должен использоваться только для разработки, а кеш, WAF и Bot Management на этом адресе недоступны; для production рекомендуется собственный домен. На этот домен ведут og:image и twitter:image у 110 из 129 статей в seo.json, image в JSON-LD NewsArticle, а также все картинки карточек и баннеров. Риск: при росте трафика или обходе Googlebot-Image (в extra/sitemap-sweep-indexed.json около 4,6 тыс. URL новостей) картинки могут отдаваться с ограничением, что скажется на Google Images и Discover; домен картинок нельзя защитить и кешировать на своей стороне.

**Доказательство.** curl -I https://pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev/media/bdcce6c1-18fd-408d-884c-ee88d42dd218/large.webp: 200, image/webp, Cache-Control: public, max-age=31536000, immutable, Server: cloudflare (заголовка cf-cache-status нет); в HTML: <img src="https://pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev/media/.../desktop.webp"> на /en, /en/news/read/*, /en/coin/bnb. Документация Cloudflare: developers.cloudflare.com/r2/buckets/public-buckets/ ("Public access through r2.dev subdomains is rate-limited and should only be used for development purposes").

**Рекомендация.** Подключить к бакету собственный домен (например поддомен сайта), переписать ссылки в HTML, og:image и JSON-LD, а старые адреса оставить рабочими на переходный период. Проверить Cache-Control и CDN-кеш уже на новом домене.

### I-2 [Medium] Для ~68% страниц (241 из 353) og:image и twitter:image — /logo.png: белый знак на прозрачном фоне 954x348 при заявленных 1200x630

**Что и почему важно.** Все шаблоны, кроме статей (главная, coin, stock, pairs, currency, brokers, exchanges, topic, tools, about, списки), используют одно изображение https://theunum.io/logo.png. Фактически это PNG 954x348 (соотношение 2,74:1): белый знак на прозрачном фоне (113 739 непрозрачных пикселей, из них 110 507 чисто белые), на светлой карточке соцсети или мессенджера он невидим, при том что og:image:width/height объявляют 1200x630. Файл отдаётся с Cache-Control: private, no-store, no-cache. Google для Discover просит не использовать общие картинки вроде логотипа. Для twitter:card=summary_large_image такой файл будет обрезан или показан с пустыми полями.

**Доказательство.** https://theunum.io/logo.png: PNG 954x348 RGBA (Pillow), прозрачный фон, 110 507 белых пикселей; <meta property="og:image" content="https://theunum.io/logo.png"> и og:image:width 1200 / og:image:height 630 на /en, /en/coin/bnb, /en/pairs/btc-usd, /en/stock/api, /en/ratings/brokers/etoro, /en/tools/converter; seo.json: 241 из 353 страниц имеют og:image=.../logo.png; заголовки ответа: Cache-Control: private, no-store, no-cache, must-revalidate.

**Рекомендация.** Сделать фирменную og-картинку 1200x630 на тёмном или цветном фоне, указать реальные размеры, отдавать с публичным Cache-Control. Для coin, pairs, currency и stock генерировать карточку с названием и тикером (динамический og-image).

### I-3 [Medium] Обложки статей для Discover малы: 4 из 18 проверенных ≥1200 px, 12 имеют 880x495, 2 — 480x270

**Что и почему важно.** Google для Discover рекомендует изображения шириной не менее 1200 px (и более 300 тыс. пикселей). По выборке из 18 уникальных обложек статей (og:image и image в JSON-LD совпадают): 4 имеют 1200x675 (новые материалы), 12 имеют 880x495, 2 имеют 480x270 (129,6 тыс. пикселей, ниже рекомендации Google в 300 тыс.). Для обложки новости про IKEA на сервере нет варианта больше desktop.webp 880x495: large.webp отдаёт 404 (так загружен исходник). Заявленные og:image:width/height при этом верны для всех 18 файлов (хорошо).

**Доказательство.** og:image 1200x675: /en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks, /en/analysis/read/what-will-happen-oil-prices-amid-middle-east-conflict-us-sanctions, /de/news/read/bcg-institut-bis-2030-..., /ru/analysis/read/solana-uskoryaet-finalizatsiyu-do-150-ms-...; 880x495: /en/news/read/ikea-predstavila-sovmestnuyu-kollektsiyu-mebeli-s-brendom-xbox-iz-12-predmetov, /en/analysis/read/fed-ecb-opec-what-will-drive-markets-from-october-5-11 и ещё 10; 480x270: /ru/news/read/model-gpt-56-sol-samostoyatelno-sozdala-arhite..., /ru/news/read/osnovatel-binance-chanpen-chzhao-nazval-bitkoi...; .../media/d2af84b6-86a9-4887-b130-acd54e67b387/large.webp = 404, desktop.webp = 880x495 (Pillow). Документация: developers.google.com/search/docs/appearance/google-discover ("At least 1200 px wide", "More than 300,000 total pixels").

**Рекомендация.** Загружать для новостей исходник от 1200 px по ширине (16:9) и генерировать large.webp; перегенерировать архив для самых свежих материалов, а JSON-LD/og:image указывать на large-вариант.

### I-4 [Medium] В robots meta нет max-image-preview:large на статьях

**Что и почему важно.** На статьях robots meta равен "index, follow", заголовка X-Robots-Tag нет. Документация Google для Discover связывает показ крупных изображений с директивой max-image-preview:large (или AMP). Какое поведение по умолчанию у Google без директивы, в этом аудите отдельно не проверял, но сам Discover-документ называет директиву условием показа большого превью.

**Доказательство.** https://theunum.io/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks: <meta name="robots" content="index, follow"/>; curl -D - показывает ответ без X-Robots-Tag. Документация: developers.google.com/search/docs/appearance/google-discover.

**Рекомендация.** Для news/read и analysis/read добавить <meta name="robots" content="index, follow, max-image-preview:large"> (после увеличения самих обложек, см. выше).

### I-5 [Medium] LCP-элемент на всех шаблонах — рекламный баннер с fetchpriority="low", а скрытый дубликат баннера тоже скачивается

**Что и почему важно.** Над контентом выводится рекламный "skin"-баннер (a.ServedBanner > picture > img.ServedBanner-img, 2600x1080, ~188 КБ) с fetchpriority="low", и именно он становится LCP на десктопе и на мобиле: во всех 10 страницах Lighthouse (03.11.2026) и во всех моих рендерах (8 страниц на 1440 px и 4 на 390 px). Пока обложка статьи, как положено, имеет loading="eager" и fetchpriority="high", LCP-кандидат с низким приоритетом задерживает отрисовку. Кроме того, на странице две версии баннера (светлая и тёмная тема), вторая в DOM скрыта (0x0), но скачивается (72 424 байта, аудит offscreen-images на 10 из 10 страниц).

**Доказательство.** Lighthouse lighthouse/en.json и ещё 9 файлов: LCP element = div.SiteShell > a.ServedBanner > picture.ServedBanner-picture > img.ServedBanner-img (fetchpriority="low", width="2600" height="1080"); Playwright (PerformanceObserver) на /en, /en/news/read/ikea-..., /en/analysis/read/apple-..., /en/coin/bnb, /en/pairs/btc-usd, /en/ratings/brokers/etoro: LCP = IMG.ServedBanner-img (url .../media/a6723ca1-ce3a-4c6a-a017-892465d244dc/desktop.webp, size 957037), мобильные рендеры: mobile.webp того же баннера; offscreen-images: .../2fc29efc-.../desktop.webp wasted 72424 B.

**Рекомендация.** Не ставить fetchpriority="low" на баннер, который попадает в первый экран, либо отдавать баннер нужной темы, а не обе; обложку статьи оставить с fetchpriority="high". Пересчитать LCP после изменения.

### I-6 [Medium] Карточки новостей грузят large.webp 1200x675 в слоты 109–436 px без srcset и sizes (Lighthouse: до 2,2 МБ лишнего на главной)

**Что и почему важно.** Миниатюры в блоках HomePinnedCard, HomeLatestNewsItem, ArticleItem выводятся тегом <img> с одним src на large.webp или desktop.webp (до 1200x675), без srcset и sizes. Фактический размер показа: 136x92 (HomePinnedCard), 260x140 (HomeLatestNewsItem), 245x200 (ArticleItem). Аудит uses-responsive-images получил score 0 на всех 10 страницах: экономия 2223 КиБ на главной, 1118 КиБ на /en/analysis, 1139 КиБ на /en/currency/usd-eur, 987 КиБ на конвертере, 897 КиБ на /en/coin/bnb, 793 КиБ на статье. Для логотипов брокеров уже используется Next/Image с srcset (w=128), то есть решение в проекте есть.

**Доказательство.** Playwright 1440 px на https://theunum.io/en: HomePinnedCard-image nat 1200x675, disp 136x92; HomeLatestNewsItem-photo nat 1200x675, disp 260x140; Lighthouse uses-responsive-images: .../media/618eb57e-4f32-42da-b4bb-a51cddb13a6b/large.webp totalBytes 217 286, wastedBytes 207 522. Сводка по 10 JSON в reports/theunum-io/lighthouse/.

**Рекомендация.** Применить Next/Image (или srcset/sizes с вариантами small 400, mobile 576, desktop 880) ко всем карточкам; для миниатюр использовать small-вариант.

### I-7 [Medium] Иллюстрации в теле статей и коммодити-страниц с alt="" (и без width/height); правило img-no-alt из seo.json в основном ложно

**Что и почему важно.** В контенте (EditorJsContent-figure) часть изображений идёт с пустым alt и без размеров: /en/commodity/aluminium (3 из 5 картинок с r2.dev), /en/commodity/henry-hub-natural-gas (8 из 12), /en/analysis/read/fed-ecb-opec-... (2 из 2), /en/analysis/read/high-rates-begin-pressure-economy-... (4 из 4), ru-аналитика altsezon и solana (по 3 из 3). У других статей (например Apple) редакторские alt описательные ("Forecast of memory price increase in Q4 2026: DRAM +10-15%, NAND Flash +15-20%"), то есть поле есть, но заполняется не всегда. Одновременно правило img-no-alt из seo.json (сработало на 353 из 353 страниц) в основном ложное: в моей выборке из 879 тегов <img> нет ни одного без атрибута alt; пустой alt стоит у трекинг-пикселя Яндекс.Метрики (83), рекламных баннеров внутри ссылки с aria-label (166), логотипов брокеров в таблицах (60), миниатюр новостей на главной внутри ссылки с aria-label, равным заголовку (20) — это допустимое оформление декоративных изображений.

**Доказательство.** https://theunum.io/en/commodity/aluminium: <figure class="EditorJsContent-figure"><img src="https://pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev/media/cef7aba9-d049-4bce-84cb-d910412d589e/desktop.webp" alt="" loading="lazy"/></figure>; https://theunum.io/en/analysis/read/high-rates-begin-pressure-economy-what-expect-october-19-23 (4 из 4 с alt=""); сводка: 879 <img> на 73 страницах первой выборки, 0 без атрибута alt, 379 с alt="" (баннеры 166, пиксель Метрики 83, логотипы брокеров 60, иллюстрации контента 32, миниатюры главной 20, флаги 18). seo.json: img-no-alt на 353/353 страниц, на /en/tools/converter 2 из 8; в моём разборе той же страницы из 10 img три с alt="" (пиксель Метрики и 2 баннера), без атрибута alt ни одного.

**Рекомендация.** Сделать alt обязательным для иллюстраций в редакторе (EditorJS) и добавить ширину/высоту; из отчёта убрать срабатывание img-no-alt на alt="" у декоративных изображений (пиксель Метрики, баннеры, логотипы рядом с названием).

### I-8 [Low] Служебная метка рекламной кампании попадает в aria-label баннера на английских страницах

**Что и почему важно.** Ссылка баннера содержит aria-label из внутренней CMS-метки на русском (название клиента, тип размещения, количество категорий), при этом img внутри имеет alt="", так что именно эта строка становится доступным именем ссылки. На EN-страницах пользователь скринридера слышит "Сквозной — фон контента (skin) · 16 кат.".

**Доказательство.** https://theunum.io/en/news/read/ikea-predstavila-sovmestnuyu-kollektsiyu-mebeli-s-brendom-xbox-iz-12-predmetov: <a href="https://go.theunum.io/tpgltbyy" ... rel="noopener noreferrer sponsored" class="ServedBanner ServedBanner_variant_backdrop" aria-label="Axi · Сквозной — фон контента (skin) · 16 кат.">. Баннер (a.ServedBanner) выводится на всех проверенных шаблонах; текст метки менялся только у конкретной кампании.

**Рекомендация.** Задавать aria-label из публичного поля (например название рекламодателя или "Реклама" на языке локали), служебные поля не выводить.

### I-9 [Low] Мелкие замечания: иконки CoinGecko как внешние PNG без размеров, заглушка no-photo, alt карточек на другом языке, низкое разрешение hero на мобильном

**Что и почему важно.** Иконки монет подгружаются с coin-images.coingecko.com (PNG 250x250 при показе 28x28) без width/height и без loading=lazy; на главной пять иконок вынесены в preload. На /en/analysis/read/apple-... одна карточка связанных материалов использует заглушку /_next/image?url=%2Fno-photo.jpg&w=1920&q=90 с alt, равным заголовку статьи. На /en/tools/converter у карточек новостей alt написаны по-русски ("Адам Бэк вновь раскритиковал BIP-110..."). Hero статьи на мобильном берёт small.webp 400x225 для слота 366x206 без srcset, то есть на экранах с плотностью 2–3x картинка будет размытой.

**Доказательство.** https://theunum.io/en: <link rel="preload" as="image" href="https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400"> (5 штук), nat 250x250 / disp 28x28; https://theunum.io/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks: <img src="/_next/image?url=%2Fno-photo.jpg&w=1920&q=90" alt="Apple raised prices for the Mac and iPad ..." class="ArticleItem-photo">; https://theunum.io/en/tools/converter: alt="Адам Бэк вновь раскритиковал BIP-110 и его сторонников"; Playwright 390 px: NewsPhoto-img nat 400x225 disp 366x206 (small.webp).

**Рекомендация.** Размещать иконки у себя (WebP, нужного размера, с width/height), заменить заглушку на пустой alt или реальное изображение, локализовать alt карточек, добавить srcset для hero.

## Что не проверено

- Реальный вес и размеры всех изображений сайта не измерялись: проверены ~40 файлов (обложки 18 статей, hero, баннеры, логотип, иконка), остальное через Lighthouse 10 страниц.
- Индексация картинок в Google Images и поведение Googlebot-Image на r2.dev не проверялись (нет Search Console и операторов site:); риск по лимитам r2.dev взят из документации Cloudflare, а не из измерений.
- Image sitemap и метаданные IPTC/EXIF не проверялись; Image SERP (DataForSEO) недоступен.
- Поведение srcset на реальных экранах 2–3x не измерялось, только эмуляция 390 px и 1440 px в headless Chromium.
- Дефолтное поведение Google без max-image-preview в robots meta отдельно не сверялось (использована формулировка документа Discover).
- Динамическое переключение светлой и тёмной темы баннера не проверялось в браузере с реальными настройками.
- Изображения в es, kk, ar, ko локалях не проверялись, только en, ru, de, zh.

## Источники

Google Search Central: appearance/google-discover, structured-data/article; Cloudflare R2: developers.cloudflare.com/r2/buckets/public-buckets/. Правила плагина claude-seo: skills/seo-images/SKILL.md (пороги размеров, lazy, fetchpriority, CLS).
