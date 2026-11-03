# Visual & Mobile — theunum.io

Дата замеров: 2026-11-03. Методология: claude-seo v2.5.0 (`agents/seo-visual.md`): viewport desktop 1920×1080 и mobile 375×812 (DPR 2, `is_mobile`, touch), дополнительно 320×568, 768×1024, 1366×768 для проверки горизонтального скролла. Страницы: `/en`, `/en/coin/bitcoin`, `/en/news/read/china-warns-ai-market-overheating-risks`, `/en/tools/converter`, `/en/currency/usd-eur`. Запросы с `Accept-Language: en`.

**Оценка Visual & Mobile: 80 / 100.** Обоснование: адаптивность рабочая (горизонтального скролла нет ни на одном из 5 размеров экрана на 5 страницах), viewport meta корректен, на 4 из 5 страниц виден содержательный H1 в первом экране, основной контент виден без прокрутки, cookie-плашка не закрывает H1 и имеет равнозначные «Accept»/«Reject», базовый шрифт 16 px, Lighthouse accessibility на mobile 96–100. Снижают оценку: H1 главной скрыт и состоит только из названия бренда, много мелких зон нажатия (<44 px), плашка занимает 21% высоты mobile-экрана, несколько мелких визуальных дефектов (слово «Commodities» рвётся посередине, значение в поле конвертера обрезается), служебная русская подпись рекламного баннера в `aria-label` на английской странице, трекеры стартуют до выбора в cookie-плашке.

## Скриншоты

Каталог `reports/theunum-io/claude-seo/screenshots/`. Снимки сделаны собственным скриптом Playwright (Chromium из окружения плагина), потому что `capture_screenshot.py` называет файлы только по имени хоста (разные страницы затирали бы друг друга) и ждёт `networkidle`, а у сайта постоянно идут аналитические запросы. Снимки — первый экран (viewport), плюс полностраничные для главной.

- `desktop.png`, `mobile.png` — копии `home-desktop.png` и `home-mobile.png` (контракт плагина).
- `home-desktop.png`, `home-mobile.png`, `home-desktop-full.png`, `home-mobile-full.png`
- `coin-bitcoin-desktop.png`, `coin-bitcoin-mobile.png`
- `news-read-desktop.png`, `news-read-mobile.png`
- `converter-desktop.png`, `converter-mobile.png`
- `currency-usd-eur-desktop.png`, `currency-usd-eur-mobile.png`

В полностраничных снимках фиксированная cookie-плашка попадает в середину страницы — это артефакт захвата `full_page`, не дефект сайта.

## Первый экран (above the fold)

| Страница | H1 (DOM) | Положение H1, desktop / mobile | Что видно в первом экране |
|---|---|---|---|
| /en | `UNUM`, класс `sr-only`, размер 1×1 px (визуально скрыт) | y=250 / y=175 | Главная новость и 3 боковых, блок «Markets now» с карточками BTC/ETH/USDT/SOL/BNB (desktop); главная новость и 2 боковых (mobile). Видимые заголовки: H2 «Markets now» (y=655), H2 «Analysis» (y=1003); заголовок главной новости не является элементом заголовка |
| /en/coin/bitcoin | `Bitcoin` | y=320 / y=244 | Хлебные крошки, название, цена, переключатели периода, начало графика |
| /en/news/read/... | `China Warns of AI Market Overheating Risks` | y=299 / y=224 | Заголовок, дата и автор, иллюстрация, начало текста, виджет «Markets» (desktop) |
| /en/tools/converter | `Crypto converter` | y=299 / y=224 | Заголовок, описание, поля From/To конвертера |
| /en/currency/usd-eur | `USD/EUR` | y=320 / y=244 | Название пары, цена 0.8933, переключатели периода, график |

Единственный H1 на каждой из 5 страниц (проверено `document.querySelectorAll('h1')`). Явного CTA, кроме кнопки «Sign in» в шапке desktop (на mobile она в бургер-меню), на страницах нет — для медиа-портала это ожидаемо. Ограничение плагина: `analyze_visual.py` ищет CTA по селекторам вроде `signup/contact/demo` (вернул `cta_visible: false`), `h1_visible: true` для /en при скрытом 1×1 H1 (проверяет только координату `y`), `hero_image` указал на SVG флага языка в шапке, поле `touch_targets_ok` в скрипте всегда `true` и не вычисляется. Эти поля как доказательства я не использовал, вывод сделан по собственным замерам DOM.

## Рекламный баннер-«скин» и cookie-плашка

- **Скин Axi** (`a.ServedBanner.ServedBanner_variant_backdrop`, `rel="sponsored"`): фон за контентом 1920×798 px начиная с y=68 (под фиксированной шапкой 68 px). Открытая полоса над карточкой контента: на desktop y=68–203 (135 px, ~12.5% первого экрана) с логотипом «axi | Trade your edge» и «монетами» по бокам, на mobile y=68–128 (60 px). Контент он не перекрывает.
- **Cookie-плашка** (`.CookieAlert`, `position: fixed`, внизу): desktop y=987–1080, высота 93 px (8.6% от 1080); mobile y=640–812, высота 172 px (21.2% от 812). Кнопки «Accept» и «Reject» равнозначны по оформлению, есть ссылка на Cookie Policy. H1 и основной контент выше плашки, но на mobile она постоянно перекрывает нижнюю пятую часть экрана до выбора пользователя.
- Попапов, интерстициалов и модальных окон поверх контента при загрузке нет (в DOM присутствуют закрытые мобильные меню `HeaderMobileMenu` со смещением за правый край, на экране не видны).

## Мобильная адаптивность

- `<meta name="viewport" content="width=device-width, initial-scale=1">` присутствует.
- Горизонтальный скролл: `document.documentElement.scrollWidth` равен ширине viewport на 320, 375, 768, 1366 и 1920 px на всех 5 страницах (на 375 и 1920 — и после прокрутки страницы). Элементы, выходящие за правый край (слайды `swiper-slide`, свечение `HelperBot-glow`), обрезаются и скролл не вызывают.
- Навигация на mobile: бургер-кнопка, кнопки поиска и языка видны в шапке.
- Шрифты: базовый размер 16 px; минимальный размер видимого текста 12 px (главная, новости, конвертер) и 10 px в отдельных элементах (coin: 6 символов из 6854, usd-eur: 54–60 символов из ~3700, т.е. ~1.5%); Lighthouse `font-size` на главной mobile: 97.91% читаемого текста.
- Lighthouse accessibility (mobile, `lh/*_mobile.json`): /en 98, coin 99, news 100, converter 99, usd-eur 96; `viewport` и `target-size` (axe) — pass.

### Зоны нажатия на mobile (375×812)

Считались видимые в пределах экрана по горизонтали блочные интерактивные элементы (ссылки/кнопки/поля, без инлайновых ссылок в тексте), минимальная сторона bounding box:

| Страница | Всего | < 24 px | < 44 px |
|---|---|---|---|
| /en | 74 | 2 | 40 |
| /en/coin/bitcoin | 55 | 7 | 35 |
| /en/news/read/... | 53 | 2 | 31 |
| /en/tools/converter | 57 | 5 | 37 |
| /en/currency/usd-eur | 64 | 7 | 42 |

Частые случаи: `a.Badge`, `button.Toggle` (переключатели периода), `FooterSocialLinks-link`, `button.ConverterQuotes-row` (21 px по высоте), `Accordion-trigger` FAQ (17 px по высоте), логотип в шапке 64×14 px. Порог плагина — 48×48 px; Lighthouse/axe `target-size` проходит (учитывает исключение по отступам).

## Находки

### V1. Medium. Аналитические и рекламные трекеры стартуют до выбора в cookie-плашке

- **Что:** плашка сообщает «You can accept or reject optional cookies», но свежий контекст браузера без кликов за 5 секунд обращается к `googletagmanager.com`, `connect.facebook.net`, `mc.yandex.ru` и `mc.yandex.com`, `stats.g.doubleclick.net`, `region1.analytics.google.com` и устанавливает `_ga`, `_ga_NGFNL1SNTC`, `_fbp`, `_ym_uid`, `_ym_d`, `_ym_isad`, `yandexuid`, `yuidss`, `bh` и др. Lighthouse `third-party-cookies`: 14 cookies на главной.
- **Почему важно:** поведение расходится с текстом плашки; вопрос соответствия требованиям (GDPR/ePrivacy и т.п.) выходит за рамки этого аудита — передать владельцу категории Privacy/Compliance. Попутно загрузка скриптов до согласия утяжеляет первый экран (см. Performance, находка про сторонние скрипты).
- **Рекомендация:** не загружать и не инициализировать трекеры до согласия (consent mode/gating), после «Reject» не ставить cookie.
- **Evidence:** `work-perf/extra_results.json` (`preconsent_hosts`, `preconsent_cookies`, `preconsent_banner_visible: true`), Chromium без взаимодействия на `https://theunum.io/en`; `lh/home_r1_mobile.json` → `third-party-cookies`.

### V2. Low. H1 главной скрыт и состоит только из названия бренда

- **Что:** на `/en` единственный H1 — `<h1 class="sr-only">UNUM</h1>` размером 1×1 px (координаты x=289,y=250 desktop; x=11,y=175 mobile). Видимый крупный заголовок главной новости не размечен как заголовок, видимые заголовки — H2 «Markets now», «Analysis».
- **Почему важно:** на главной нет описательного H1 с темой сайта (новости и котировки); для пользователей скринридеров заголовок страницы — только «UNUM».
- **Рекомендация:** сделать H1 описательным (например, «Crypto, currency and stock market news and live quotes») и/или видимым; решить совместно с SEO-категорией.
- **Evidence:** `work-perf/visual_results.json` → `/en` `analysis.h1` (`cls: "sr-only"`, `w:1`, `h:1`), `headingsInFold`.

### V3. Low. Многие зоны нажатия на mobile меньше 44 px

- **Что:** см. таблицу выше: 31–42 блочных элемента на странице <44 px, 2–7 элементов <24 px. Примеры: логотип 64×14 px, строки `ConverterQuotes-row` высотой 21 px, FAQ-триггеры высотой 17 px, переключатели периода `Toggle`.
- **Почему важно:** сложнее попасть пальцем, риск случайных нажатий; plugin-порог 48×48 px не выполняется, хотя Lighthouse/axe `target-size` проходит.
- **Рекомендация:** увеличить область нажатия (padding/`min-height: 44px`) для переключателей периода, строк котировок, FAQ-триггеров, ссылок-значков и логотипа, не меняя визуального размера.
- **Evidence:** `work-perf/extra_results.json` → `tap_home`, `tap_coin-bitcoin`, `tap_news-read`, `tap_converter`, `tap_currency-usd-eur`; `lh/*_mobile.json` → `target-size` (score 1).

### V4. Low. Cookie-плашка занимает 21% высоты mobile-экрана до выбора пользователя

- **Что:** `.CookieAlert` `position: fixed`, 375×172 px, y=640–812 из 812 (desktop: 93 из 1080 px, 8.6%). Скрыть без выбора нельзя.
- **Почему важно:** заметная часть первого mobile-экрана закрыта (на скриншотах обрезаются график, карточки и поля конвертера); основной контент и H1 при этом остаются выше плашки.
- **Рекомендация:** компактнее вёрстка плашки на mobile (одна строка текста + кнопки в ряд), высота ≤ ~100 px.
- **Evidence:** `screenshots/home-mobile.png`, `coin-bitcoin-mobile.png`, `converter-mobile.png`; `work-perf/visual_results.json` → `fixedSticky` (`CookieAlert`, y=640, h=172).

### V5. Low. Слово «Commodities» разрывается посередине в табах виджета «Markets»

- **Что:** на `/en/news/read/...` (1920×1080) в таб-навигации сайдбара кнопка `button.TabsNav-tab` шириной 78 px, шрифт 13 px, `overflow-wrap: anywhere`: текст «Commodities» занимает два фрагмента (64 и 18 px) и отображается как «Commodit / ies».
- **Рекомендация:** увеличить ширину таба или переформатировать (сокращение, горизонтальный скролл табов, `overflow-wrap: normal`).
- **Evidence:** `screenshots/news-read-desktop.png`; DOM: `TabsNav-tab` `w=78`, `overflowWrap: anywhere`, два rect-фрагмента текста.

### V6. Low. Результат конвертера обрезается в поле на mobile

- **Что:** `/en/tools/converter`, 375 px: поле `#crypto-to` со значением `77598.83482238` имеет `clientWidth=140`, `scrollWidth=183` — часть цифр не видна (на скриншоте «77675.65678…» обрезано).
- **Рекомендация:** уменьшать размер шрифта по длине значения, округлять отображение или переносить поле на всю ширину.
- **Evidence:** `screenshots/converter-mobile.png`; DOM: `#crypto-to` `cw=140 sw=183`.

### V7. Low. Служебная русская подпись рекламного баннера в `aria-label` на английской странице

- **Что:** на `/en` ссылка скина имеет `aria-label="Axi · Сквозной — фон контента (skin) · 16 кат."` (внутреннее название кампании на русском), это имя ссылки для скринридеров вместо описательного текста.
- **Рекомендация:** использовать локализованную понятную подпись (например, «Advertisement: Axi») и не выводить внутренние названия кампаний в публичную разметку.
- **Evidence:** `curl --compressed -H 'Accept-Language: en' https://theunum.io/en | grep -o 'aria-label="Axi[^"]*"'`.

### V8. Info. Ошибки CORS сторонней Яндекс.Метрики (Вебвизор) в консоли на странице новости

- **Что:** на `/en/news/read/...` (desktop и mobile) в консоли: `Access to fetch/XMLHttpRequest at 'https://mc.yandex.com/webvisor/105103294?...' ... blocked`, `net::ERR_FAILED`. На остальных четырёх страницах ошибок консоли нет. Lighthouse `errors-in-console` — pass.
- **Рекомендация:** проверить настройки Вебвизора/домена в Метрике; влияния на пользователя нет, но запись сессий для этих визитов, вероятно, не работает.
- **Evidence:** `work-perf/visual_results.json` → `news-read` `console_errors`, `failed_requests`.

## Что работает хорошо

- Нет горизонтального скролла на 320/375/768/1366/1920 px на 5 страницах.
- Корректный viewport meta; базовый шрифт 16 px.
- На coin, новости, конвертере и паре H1 содержательный, в первом экране на всех проверенных размерах.
- Основной контент (новости, цены, поля конвертера) виден без прокрутки; рекламный скин его не перекрывает; нет попапов и интерстициалов.
- Cookie-плашка с равнозначными «Accept»/«Reject» и ссылкой на политику.
- Lighthouse accessibility mobile 96–100, `target-size` и `viewport` — pass.
- Мобильное меню (бургер), поиск и переключатель языка доступны в шапке.

## Что не проверял

- Состояние после принятия/отклонения cookie-плашки (вид страницы без неё, поведение виджета HelperBot, закреплённого внизу экрана).
- Светлая тема (проверена только тёмная, `class="dark"`), другие локали (ru, es, kk, ar с RTL, zh, ko, de), другие страницы сайта.
- Safari/Firefox, реальные устройства, ландшафтная ориентация, масштабирование шрифта в системе.
- Подробный перебор контраста и порядок фокуса (кроме результатов Lighthouse).
- Полноценный анализ accessibility-tree (`render_page.py --a11y-tree`) — не запускал.
- Планшетный размер 768×1024 и ноутбучный 1366×768 проверены только на горизонтальный скролл и положение H1, скриншоты не снимал.
- Сдвиги раскладки (CLS) на `/coin/*` (0.132 на mobile в Chromium) описаны в категории Performance.
