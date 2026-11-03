# Performance (Core Web Vitals) — theunum.io

Дата замеров: 2026-11-03. Методология: claude-seo v2.5.0 (`agents/seo-performance.md`, `references/cwv-thresholds.md`). Пороги CWV по плагину: LCP ≤2.5 с / 2.5–4.0 с / >4.0 с; INP ≤200 / 200–500 / >500 мс; CLS ≤0.1 / 0.1–0.25 / >0.25 (оценивается p75 по field-данным; FID не используется).

**Оценка Performance: 40 / 100.** Обоснование: lab-оценка Lighthouse на мобильном профиле 33–38 (медианы по страницам 34–37), на desktop-профиле 58–65; field-данных нет, поэтому прохождение CWV подтвердить нельзя. Тянут вниз: только HTTP/1.1 при 166–297 запросах на страницу, 49–84 stylesheet-ссылок в head, LCP-элемент — рекламный баннер с `fetchPriority="low"`, тяжёлая гидратация на мобильном CPU (TBT 832–1231 мс), 2.5–4.5 МиБ веса страницы. Плюсы: статика кэшируется `immutable` на год, gzip включён, CLS в основном в норме, TTFB документа обычно 0.2–0.9 с.

## Важное ограничение: field-данных (CrUX) нет

- **PageSpeed Insights без ключа недоступен.** `pagespeed_check.py` и прямой запрос к `runPagespeed` отдают HTTP 429: `Quota exceeded for quota metric 'Queries' and limit 'Queries per day'`, в деталях `quota_limit_value: "0"`, `quota_limit: defaultPerDayPerProject`. То есть суточная квота безключевого проекта равна нулю, повтор не поможет. Пробовал 3 раза (старт, прямой curl, повтор через ~20 с после ожидания), дальше не долбил. Следовательно, нет ни PSI lab (Lighthouse 13.x), ни `loadingExperience` (CrUX на уровне URL), ни `originLoadingExperience` (CrUX на уровне origin).
- **CrUX API** (`pagespeed_check.py --crux-only`, `lcp_subparts.py`) требует API-ключ, ключа нет. Подчасти LCP по полевым данным и INP получить нельзя.
- **Вывод:** на уровне URL и на уровне origin field-данных у меня нет. Нельзя утверждать ни «CWV пройдены», ни «CWV провалены». Всё ниже — lab-данные, и источник каждой цифры указан.

## Источники замеров

- **LH-mobile** — Lighthouse 12.8.2 (локальный, из `node_modules` проекта; PSI запускал бы Lighthouse 13.x, поэтому оценки сопоставимы, но не идентичны), профиль по умолчанию: эмуляция Moto G Power, симулированный 4G (RTT 150 мс, 1638 кбит/с), CPU ×4. 3 прогона на страницу, в таблице медианы (в скобках разброс).
- **LH-desktop** — тот же Lighthouse с `--preset=desktop` (RTT 40 мс, 10240 кбит/с, CPU ×1), 3 прогона, медианы.
- **PW** — Chromium (Playwright) без троттлинга на этом Mac, живая сеть, `PerformanceObserver` для LCP/CLS, viewport 1920×1080 (desktop) и 375×812 DPR2 mobile. Один прогон на страницу, разброс между прогонами большой (см. ниже), поэтому это иллюстрация, а не норма.
- **curl** — заголовки, протокол, кэширование, размеры.
- Сервер медленный и отвечает с разбросом, поэтому браузерные прогоны шли не более чем по 2 параллельно.

## Таблица метрик

LH-mobile (Lighthouse 12.8.2, симуляция Moto G Power / 4G), медианы 3 прогонов:

| URL | Perf | LCP, мс | FCP, мс | TBT, мс | CLS | SI, мс | Вес, МиБ |
|---|---|---|---|---|---|---|---|
| /en | 37 (33–38) | 10788 (9880–11591) | 7810 | 832 (722–1142) | 0 | 9167 | 3.03 |
| /en/coin/bitcoin | 35 (33–39) | 7793 (7431–8651) | 6987 | 916 (618–1113) | 0.07 | 10769 | 2.73 |
| /en/news/read/china-warns-ai-market-overheating-risks | 35 (30–41) | 9254 (9222–9480) | 7861 | 906 (674–1697) | 0.0004 | 9032 | 2.58 |
| /en/tools/converter | 35 (32–42) | 7678 (6776–8039) | 6232 | 1231 (594–1233) | 0.041 | 10236 | 2.49 |
| /en/currency/usd-eur | 34 (33–35) | 8618 (7894–8734) | 6924 | 1052 (934–1083) | 0.0001 | 10919 | 2.87 |

LH-desktop (Lighthouse 12.8.2, `--preset=desktop`), медианы 3 прогонов:

| URL | Perf | LCP, мс | FCP, мс | TBT, мс | CLS | SI, мс | Вес, МиБ |
|---|---|---|---|---|---|---|---|
| /en | 58 (56–58) | 4644 (4592–5896) | 3824 | 66 (20–70) | 0.001 | 4475 | 4.53 |
| /en/coin/bitcoin | 65 (62–65) | 2985 (2858–3357) | 2937 | 37 (36–50) | 0.072 (0.037–0.072) | 3717 | 3.16 |
| /en/news/read/... | 59 (56–59) | 4284 (4021–5130) | 3853 | 90 (18–106) | 0.001–0.002 | 4381 | 3.41 |
| /en/tools/converter | 64 (63–66) | 3156 (2869–3285) | 3156 | 52 (25–86) | 0.023 | 3659 | 3.10 |
| /en/currency/usd-eur | 62 (59–63) | 3465 (3097–4325) | 3224 | 41 (8–76) | 0.021 | 4674 | 3.35 |

PW (Chromium без троттлинга, один прогон; LCP-элемент по `PerformanceObserver`):

| URL | LCP desktop, мс | LCP mobile, мс | TTFB (responseStart) desktop / mobile, мс | CLS desktop / mobile (после загрузки и прокрутки) |
|---|---|---|---|---|
| /en | 5104 | 2676 | 809 / 446 | 0.0003 / 0 |
| /en/coin/bitcoin | 4384 | 1544 | 895 / 511 | 0.0466 / 0.132 |
| /en/news/read/... | 2948 | 2624 (элемент `P`, не баннер) | 761 / 358 | 0.0029 / 0 |
| /en/tools/converter | 1736 | 3032 | 581 / 607 | 0.013 / 0 (в 3 повторах 0.038–0.0555) |
| /en/currency/usd-eur | 2412 | 2504 | 434 / 801 | 0.0001 / 0.0002 |

Разброс PW: для /en desktop отдельные повторные прогоны дали FCP 1664 и 2032 мс против 5104 мс в таблице; для coin desktop 1480 и 1596 мс. Единичные значения PW нельзя считать типичными, главное в них — идентичность LCP-элемента и порядок величин.

Field (CrUX на уровне URL и origin): **данных нет** (см. выше). INP: **не измерим без field-данных**; в lab есть только TBT (таблицы выше).

LCP по подчастям (Lighthouse 12.8.2, медианы каждой подчасти по 3 прогонам; подчасти не обязаны складываться ровно в медиану LCP; CrUX-подчасти недоступны):

| URL, профиль | TTFB | Load delay | Load time | Render delay |
|---|---|---|---|---|
| /en mobile | 1029 | 2882 | 1856 | 4925 |
| /en desktop | 1021 | 440 | 1265 | 2122 |
| coin mobile | 679 | 1289 | 1941 | 3446 |
| coin desktop | 624 | 201 | 1194 | 1026 |
| converter mobile | 660 | 771 | 1609 | 4638 |
| converter desktop | 709 | 157 | 1225 | 998 |
| usd-eur mobile | 840 | 1402 | 1555 | 5060 |
| usd-eur desktop | 1155 | 0 | 771 | 1196 |
| news desktop | 728 | 179 | 994 | 2511 |
| news mobile | LCP не изображение (текстовый блок), разбивки на подчасти нет | | | |

Везде самая большая подчасть — render delay (элемент уже загружен, но не отрисован) либо load delay на мобильном профиле.

LCP-элемент: на LH-mobile у /en, coin, converter, usd-eur это `div.SiteShell > a.ServedBanner > picture.ServedBanner-picture > img.ServedBanner-img` (рекламный фон-«скин» Axi, `<img fetchPriority="low" sizes="100vw" width="2600" height="1080">`). В PW LCP-элемент — тот же `img.ServedBanner-img` на 5 из 5 страниц desktop и на 4 из 5 mobile; на новости mobile LCP — абзац текста.

## Находки

### P1. High. Сайт отдаётся только по HTTP/1.1 при 166–297 запросах на страницу

- **Что:** nginx не согласует HTTP/2: при `curl --http2 -v https://theunum.io/en` в логе `ALPN: curl offers h2,http/1.1` и `ALPN: server accepted http/1.1`, `http_version=1.1`. Заголовок `Server: nginx/1.28.3`, `Alt-Svc` нет. Так же отвечает `api.theunum.io` (`http=1.1`). Часть сторонних запросов идёт по h2/h3 (на home mobile: 15 запросов h2, 9 запросов h3, 177 запросов http/1.1).
- **Наблюдение:** Lighthouse `uses-http2`: 173 (home mobile) – 255 (home desktop) запросов не по HTTP/2, по страницам 140–258. В PW на /en desktop 213 из 250 ресурсов по `http/1.1`; из 104 CSS-запросов 70–74 (два прогона) начинали отправку более чем через 200 мс после постановки в очередь (по 4 страницам/профилям максимум 0.72–1.1 с) — похоже на упор в лимит 6 соединений на хост.
- **Почему важно:** на странице десятки CSS и JS чанков (см. P4); HTTP/1.1 сериализует их и увеличивает FCP/LCP, особенно на мобильной сети с высокой задержкой.
- **Рекомендация:** включить `http2 on;` (nginx ≥1.25.1, `listen 443 ssl; http2 on;`) на `theunum.io` и `api.theunum.io`, по возможности HTTP/3. Затем повторить замер: часть потерь на очереди исчезнет сразу.
- **Evidence:** `curl -sS -v --http2 -o /dev/null -H 'Accept-Language: en' https://theunum.io/en` (ALPN: server accepted http/1.1); `lh/*_mobile.json` → `uses-http2`.

### P2. High. LCP-элемент — рекламный баннер-«скин» с низким приоритетом загрузки; грузятся оба варианта темы

- **Что:** на `/en` (ссылка `go.theunum.io/tpgltbyy`, `rel="sponsored"`) в разметке два `<picture class="ServedBanner-picture">` (light и dark) с изображениями `.../r2.dev/media/<uuid>/{mobile|tablet|desktop}.webp`; у `<img>` стоит `fetchPriority="low"`. Lighthouse (network-requests) показывает, что оба варианта скачиваются сразу с приоритетом Low (desktop: 185 КиБ + 71 КиБ; mobile: 15 КиБ + 5 КиБ).
- **Наблюдение:** этот `img` — LCP-элемент (см. выше). У страниц с LCP-изображением render delay 1.0–5.1 с и load delay до 2.9 с (таблица подчастей). Параллельно `<link rel="preload" as="image" fetchPriority="high">` на `/en` указывает на картинку первой новости, которая LCP-элементом не является; поэтому вывод `preload_check.py` о «preload_lcp_candidate: true» для /en не соответствует фактическому LCP-элементу (preload стоит на `b11feb8f-.../large.webp`, это картинка первой новости `HomePinnedCard-image`).
- **Хост картинок:** `pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev`, то есть публичный адрес R2 `r2.dev`. В ответе `Server: cloudflare`, `Cache-Control: public, max-age=31536000, immutable`, но заголовка `cf-cache-status` нет (проверено HEAD-запросами к `desktop.webp` и `large.webp`). По документации Cloudflare, `r2.dev` предназначен для разработки (с ограничением частоты), для продакшена рекомендуют custom domain с кэшированием; перед правкой сверить с актуальной документацией.
- **Почему важно:** на 4 из 5 проверенных страниц метрика LCP измеряется по рекламной картинке, а не по контенту, и этой картинке намеренно присвоен низкий приоритет. Скачивание второго (неактивного) варианта темы — лишние байты на старте.
- **Рекомендация:** (1) выбрать, чем должен быть LCP: если баннер, то отдавать его с `fetchPriority="high"` и `<link rel="preload" as="image" imagesrcset=...>` только для активной темы/viewport; если контент, то не давать баннеру конкурировать (например, рендерить его после первой отрисовки). (2) Грузить только вариант активной темы (`<picture>` для темы через CSS-класс не спасает: оба `<img>` запрашиваются, нужен условный рендер). (3) Раздавать картинки через custom domain с CDN-кэшированием вместо `r2.dev`.
- **Evidence:** `lh/home_r1_mobile.json` → `largest-contentful-paint-element`; `/en` HTML: `<img class="ServedBanner-img" ... fetchPriority="low" ... width="2600" height="1080">`; `curl -sI .../a6723ca1-.../desktop.webp`; `work-perf/visual_results.json` (`metrics_atload.lcp.cls = "ServedBanner-img"`).

### P3. High. Тяжёлый JS: на мобильном профиле TBT 594–1697 мс, main-thread 7.2–9.1 с

- **Что:** на `/en` 41 `<script src>` (34/33/37/41 на coin/converter/usd-eur/news), сумма ~574.7 КБ по сети (gzip) на 41 файл; самый затратный — чанк `0-4srap-ffvu1.js` (содержит `react-dom` и `hydrateRoot`, 204 607 Б в распаковке, 64 629 Б gzip): 3388 мс scripting на home mobile (прогон 1), 4481 мс на converter mobile. Второй — `2k8p3x4l65g4t.js` (697 698 Б распакованный, 172 КиБ по сети, содержит polyfill; `js-libraries`: core-js-pure 3.32.2; `valid-source-maps` ругается на отсутствие source map).
- **Наблюдение (LH-mobile, медианы):** TBT 832–1231 мс; `bootup-time` 5.1–6.9 с; `mainthread-work-breakdown` 7.2–9.1 с; `unused-javascript` 223–353 КиБ; `legacy-javascript` 26–27 КиБ. На LH-desktop то же даёт TBT 37–90 мс, `bootup-time` 0.75–2.4 с, то есть проблема проявляется на слабом мобильном CPU (симуляция ×4), а не на быстром десктопе.
- **Почему важно:** TBT — лабораторный прокси интерактивности; реальный INP по field-данным получить нельзя, поэтому оценить его влияние на пользователей на средних Android-устройствах нельзя, но симуляция показывает риск.
- **Рекомендация:** уменьшить объём клиентского JS (серверные компоненты вместо клиентских, динамический `import()` для виджетов графиков/конвертера ниже первого экрана), убрать legacy-полифиллы через актуальный `browserslist`, пересмотреть что именно входит в 697 КБ-чанк, замерить INP в RUM (web-vitals) на реальных пользователях.
- **Evidence:** `lh/*_mobile.json` → `total-blocking-time`, `bootup-time`, `unused-javascript`, `legacy-javascript`; `curl --compressed .../0-4srap-ffvu1.js | wc -c`.

### P4. High. Много render-blocking CSS: 49–84 stylesheet-ссылок в head на страницу

- **Что:** на `/en` в `<head>` 75 `<link rel="stylesheet">` (73 чанка Next с `data-precedence="next"` плюс `/flags/flags.css` и `/fonts/cryptofont.css`), на coin 61, converter 49, usd-eur 66, news 84. Скриптов с `defer` нет: все `<script src ... async>`, то есть JS не блокирует, а CSS блокирует рендер.
- **Наблюдение:** Lighthouse `render-blocking-resources`: оценка экономии 2605–4415 мс на LH-mobile (медианы по страницам) и 1168–2227 мс на LH-desktop; 24–59 ресурсов в списке. С учётом P1 запросы стоят в очереди. Суммарно 85.5 КБ CSS по сети (75 файлов, часть мелких файлов не сжата).
- **Почему важно:** первая отрисовка и LCP не наступают, пока не загружены все блокирующие стили; на HTTP/1.1 каждый файл — отдельный запрос в очереди.
- **Рекомендация:** уменьшить число CSS-чанков (объединить, проверить опцию Next.js для стратегии разбиения CSS, если версия её поддерживает), встроить критический CSS, остальное подгружать неблокирующе, `flags.css` и `cryptofont.css` убрать с критического пути (см. P6). После включения HTTP/2 пересчитать выгоду.
- **Evidence:** `curl --compressed -H 'Accept-Language: en' https://theunum.io/en` → подсчёт `<link rel="stylesheet">` в `<head>`; `lh/*_*.json` → `render-blocking-resources`.

### P5. Medium. HTML не кэшируется, закрыт `no-store` (нет bfcache, нет CDN-кэша), документ крупный

- **Что:** для всех HTML-ответов `cache-control: private, no-store, no-cache, must-revalidate` и `cdn-cache-control: no-store`. Признаков CDN перед сайтом нет (заголовки отдаёт `nginx/1.28.3`).
- **Наблюдение:** TTFB документа: Lighthouse `server-response-time` 214–843 мс по 30 прогонам (медиана 363 мс), в PW `responseStart` 358–895 мс (при конкурентных прогонах отдельные замеры curl доходили до 1.3–2.2 с). Размер `/en`: 558 767 Б распакованный, 95 953 Б gzip; из них 274 КБ (49%) — inline-скрипты с RSC-payload (`self.__next_f`). Для coin 242 649 Б, usd-eur 301 933 Б, news 267 631 Б. Lighthouse `bf-cache`: fail, причина «Pages with cache-control:no-store cannot enter back/forward cache». `preload_check.py`: score 50 на /en и 25 на coin; Speculation Rules нет.
- **Почему важно:** повторные «Назад/Вперёд» перезагружают страницу с нуля; каждый заход нагружает единственный медленный сервер.
- **Рекомендация:** для публичных страниц разрешить кэширование на стороне CDN/браузера (`s-maxage` + `stale-while-revalidate`, ISR/`revalidate` в Next), снять `no-store` там, где нет персональных данных; рассмотреть CDN перед nginx; сократить RSC-payload на главной.
- **Evidence:** `curl -sS -D - -o /dev/null -H 'Accept-Language: en' https://theunum.io/en`; `lh/home_r1_mobile.json` → `bf-cache`; `claude-seo run preload_check.py https://theunum.io/en --json`.

### P6. Medium. Публичная статика отдаётся с `no-store`; два render-blocking CSS по 94–200 КБ

- **Что:** `/flags/flags.css` (200 897 Б, ~48 КБ gzip), `/fonts/cryptofont.css` (94 171 Б, ~19 КБ gzip), `/favicon.ico`, `/icons/*.svg`, `/flags/circle/*.svg` отдаются с `Cache-Control: private, no-store, no-cache, must-revalidate` (по-видимому, глобальная настройка заголовков распространяется и на статику из `public/`), хотя `/_next/static/*` корректно `public, max-age=31536000, immutable`. Оба CSS подключены в `<head>` как блокирующие на каждой странице.
- **Наблюдение:** по сети `flags.css` + `cryptofont.css` ~67 КБ gzip на каждый просмотр страницы (на каждый заход, повторно, из-за `no-store`). Lighthouse `unused-css-rules`: 63 КиБ экономии.
- **Рекомендация:** выдавать статику из `public/` с `max-age` (лучше с хэшем в имени и `immutable`), `flags.css` загружать лениво/по необходимости, вынести из критического пути.
- **Evidence:** `curl -sI -H 'Accept-Encoding: gzip' https://theunum.io/flags/flags.css`, то же для `/fonts/cryptofont.css`, `/favicon.ico`.

### P7. Medium. Сторонние скрипты аналитики: 270–920 мс блокировки main-thread на мобильном профиле, запускаются до выбора в cookie-плашке

- **Что:** при загрузке стартуют: Google Tag Manager/gtag (`G-NGFNL1SNTC`, 194 КиБ), Meta Pixel (`fbevents.js` 111 КиБ + конфиг 35 КиБ), Яндекс.Метрика (`tag.js` 69 КиБ, 105103294, включая Вебвизор-запросы). `<link rel="preload" as="script">` на `gtag/js` стоит в head.
- **Наблюдение (Lighthouse `third-party-summary`, блокировка main-thread на LH-mobile, медианы по трём прогонам, сумма сторонних кодов):** home 457 мс, coin 604, news 378, converter 523, usd-eur 313. Для прогона 1: GTM 402 мс на home mobile и 673 мс на converter mobile, Facebook 106/224 мс, Яндекс 48/26 мс. Lighthouse отмечает неиспользуемый JS у GTM 78 КиБ, у Facebook 43 КиБ, у Метрики 35 КиБ. На LH-desktop блокировка 0–29 мс.
- **Побочное наблюдение (за пределами CWV, для категории Privacy/Compliance):** свежий контекст Playwright без каких-либо кликов, при видимой cookie-плашке, за 5 с делает запросы к `googletagmanager.com`, `connect.facebook.net`, `mc.yandex.ru/.com`, `stats.g.doubleclick.net`, `region1.analytics.google.com` и устанавливает cookie `_ga`, `_ga_NGFNL1SNTC`, `_fbp`, `_ym_uid`, `_ym_d`, `_ym_isad`, `yandexuid`, `yuidss` и др. Юридическую оценку я не даю.
- **Рекомендация:** загружать аналитику и рекламные пиксели после согласия и после `load`/простоя (`requestIdleCallback`), убрать `preload` gtag из head, рассмотреть Партитаун/серверный GTM; это же снимет часть TBT.
- **Evidence:** `lh/*_mobile.json` → `third-party-summary`; `work-perf/extra_results.json` → `preconsent_hosts`, `preconsent_cookies`.

### P8. Medium. Крупные нерезайзнутые изображения новостей: 0.8–2.2 МиБ потенциальной экономии

- **Что:** карточки новостей отдают картинки `large.webp` по 143–213 КиБ каждая с `r2.dev` напрямую (миниатюры в виджетах частично идут через `/_next/image?w=128` и малы), на главной 11 картинок/1423 КиБ с `r2.dev` на mobile и 18/2516 КиБ на desktop.
- **Наблюдение:** Lighthouse `uses-responsive-images`: экономия 1252 КиБ (home mobile), 2223 КиБ (home desktop), по прочим страницам 813–1139 КиБ; `modern-image-formats` 35–43 КиБ; `offscreen-images` 4–71 КиБ. Вес страницы: 2.49–3.03 МиБ mobile, 3.10–4.53 МиБ desktop (Lighthouse `total-byte-weight`). Картинки с coingecko без `Cache-Control` (cacheLifetime 0).
- **Рекомендация:** отдавать картинки в размерах, соответствующих отображаемым (`srcset`/`sizes`, превью 2×), использовать оптимизатор изображений или готовые размеры при загрузке в R2, лениво подгружать всё ниже первого экрана.
- **Evidence:** `lh/home_r1_mobile.json` → `uses-responsive-images`, `network-requests`.

### P9. Medium. CLS на странице монеты превышает 0.1 в реальном Chromium на мобильном размере

- **Что:** `/en/coin/bitcoin`, Playwright Chromium 375×812 (DPR 2, mobile): CLS = 0.132 в 3 из 3 прогонов (порог «good» 0.1, «needs improvement» до 0.25). Сдвиги: `section.MarketHubMainExtras_section_news` 0.0667 на 2186 мс, `QuoteRelatedCards` 0.0156, `QuoteChartPanel-changes`/`QuoteRelatedCards` 0.0496.
- **Другие замеры:** LH-mobile 0.07 (3/3), LH-desktop 0.037–0.072, PW desktop 0.0466. converter: PW mobile 0.038–0.0555, LH 0.041 (в норме). Остальные страницы <0.03.
- **Ограничение:** это lab, не field; значение CLS в CrUX может отличаться.
- **Рекомендация:** зарезервировать место (min-height/skeleton) под клиентски дорисовываемые секции новостей и «похожих монет» на страницах `/coin/*`.
- **Evidence:** `work-perf/extra_results.json` → `cls_coin-bitcoin_mobile`, `clsent_coin-bitcoin_mobile`; `lh/coin_r*_mobile.json`.

### P10. Low. Нет Brotli и Speculation Rules

- **Что:** при `Accept-Encoding: br` сервер возвращает 558 735 Б без сжатия (gzip 95 637 Б работает). `preload_check.py`: `speculation_rules.inline_blocks: 0`.
- **Рекомендация:** включить Brotli на nginx (модуль `ngx_brotli`), добавить Speculation Rules для основных переходов (но сначала снять `no-store`, иначе prerender малоэффективен).
- **Evidence:** `curl -sS -o /dev/null -H 'Accept-Encoding: br' -w '%{size_download}' https://theunum.io/en`.

### P11. Info. Существующий Lighthouse-отчёт репозитория помечен «desktop», но использует мобильный троттлинг

- **Что:** `reports/theunum-io/lighthouse/*.json` (прогон 03.11.2026 18:05–18:10, Lighthouse 12.8.2): `formFactor: desktop`, но `throttling: {rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4}` и UA «moto g power». Это мобильный сетевой/CPU-профиль в десктопном viewport. Поэтому «perf 29–34, LCP 7.1–11.1 с» в том отчёте — не десктопные числа.
- **Сравнение:** для /en репозиторий даёт perf 34, LCP 11053 мс, TBT 483 мс; мои LH-mobile медианы: perf 37, LCP 10788, TBT 832 — порядок совпадает; мои LH-desktop (`--preset=desktop`): perf 58, LCP 4644, TBT 66.
- **Рекомендация (для методики аудита):** в сводке указывать профиль троттлинга; для настоящего desktop-профиля использовать `--preset=desktop` либо задавать `throttling` явно в `scripts/lighthouse.mjs`.
- **Evidence:** `reports/theunum-io/lighthouse/en.json` → `configSettings.throttling`, `emulatedUserAgent`.

### P12. Info. Нет field-данных: CWV-статус по реальным пользователям неизвестен

- Подробности в разделе «Важное ограничение». Для замыкания пробела нужен либо API-ключ Google (PSI + CrUX), либо доступ к GSC/Chrome UX Report, либо собственный RUM (`web-vitals`).
- **Evidence:** `curl 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https%3A%2F%2Ftheunum.io%2Fen&strategy=MOBILE'` → `RESOURCE_EXHAUSTED`, `quota_limit_value: "0"`.

## Что работает хорошо

- Статика `/_next/static/*` (117 проверенных файлов с главной: 75 CSS, 41 JS, 1 шрифт): все 200, `Cache-Control: public, max-age=31536000, immutable`.
- Текстовые ресурсы сжимаются gzip (`uses-text-compression` — pass; HTML 558 КБ → 96 КБ).
- Скрипты не блокируют парсинг (`async`), шрифт `woff2` с preload, `font-display` — pass.
- Размер DOM небольшой: 554–1155 элементов (порог плагина 1500).
- CLS в основном мал: 0–0.041 на 4 из 5 страниц в lab (исключение — coin, см. P9).
- TTFB документа в Lighthouse 214–843 мс (медиана 363 мс) — в целом ниже порога 800 мс из плагина, но с выбросами.
- Для основных ресурсов настроены `preconnect`/`dns-prefetch` на `api.theunum.io` и `r2.dev`.
- На десктопном профиле Lighthouse TBT мал: 8–106 мс (медианы 37–90 мс).

## Что не проверял

- Field-данные CrUX (URL и origin), INP, LCP/CLS по реальным пользователям, подчасти LCP по CrUX: нет ключа/квота PSI = 0.
- PSI-прогоны (Lighthouse 13.x) — недоступны; мои цифры из Lighthouse 12.8.2 локально.
- Страницы вне выбранных пяти (charts, quotes, ratings и т.д.), другие локали (ru, es, kk, ar, zh, ko, de).
- Реальные устройства и сети, Safari/Firefox; разные регионы (сервер/сеть тестировались с одной точки).
- Поведение после согласия/отказа в cookie-плашке (нагрузка после принятия).
- Производительность интерактивных сценариев (конвертер, графики TradingView), реальная INP.
- Нагрузочное поведение сервера и влияние параллельных запросов на TTFB.
- Влияние отдельных стилей/скриптов при удалении (A/B правок), оценки Lighthouse «Est savings» — оценочные.

## Воспроизведение

- PSI: `CLAUDE_SEO_DATA_DIR=.../seo-data CLAUDE_PLUGIN_ROOT=.../claude-seo .../claude-seo run pagespeed_check.py https://theunum.io/en --strategy mobile --json` → 429.
- Lighthouse: `CHROME_PATH=<Chrome for Testing> node_modules/.bin/lighthouse <url> [--preset=desktop] --only-categories=performance --extra-headers='{"Accept-Language":"en"}'` (скрипты и JSON в `scratchpad/ext/work-perf/`).
- Протокол: `curl -sS -v --http2 -o /dev/null -H 'Accept-Language: en' https://theunum.io/en 2>&1 | grep ALPN`.
- Свежая статья для замеров: `/en/news/read/china-warns-ai-market-overheating-risks` (datePublished 2026-11-03T14:13Z).
