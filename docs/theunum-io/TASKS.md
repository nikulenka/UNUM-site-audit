# Исправления по аудиту theunum.io от 03.11.2026

План собран по сводному аудиту ([AUDIT.md](AUDIT.md)): технический тулкит и SEO-плагин claude-seo, дубли убраны. У каждой подзадачи в скобках — номера проблем из AUDIT.md (P0-1, P1-3 и т.д.). Порядок — по зависимостям: сначала то, что ломает индексацию, потом быстрые правки с большим эффектом, потом крупные работы. Каждую подзадачу можно делать и выкатывать отдельно; подзадачи 17–19 — в основном редакционная работа.

**Общая оценка:** P0 — 4–8 ч, P1 — 74–133 ч (из них редакционная работа ≈30–58 ч), P2 — 12–15 ч.

**Как проверять.** У каждой подзадачи есть «Готово, когда» и команды для самопроверки. Все `curl` — с заголовком `Accept-Language: en`, кроме тех, где проверяется поведение без него. После выкатки — полный повторный аудит (подзадача 20).

## Вопросы владельцу

Начинать можно сразу; от ответов зависит объём подзадач 1, 3 и 18.

1. **Партнёр в рейтинге брокеров.** Оставить Axi первым с плашкой партнёра или ранжировать по методике, а партнёрство показывать отдельно? (P1-1)
2. **Валютные пары.** В UNM-247 решено оставить все пары, но генератор для `zh/ko/de` отдаёт 40 пар на локаль (в октябре — 29 070). Сокращение осознанное? (P0-1)
3. **Локаль `de` для монет, акций, пар, индексов:** файлы sitemap пустые (404), страницы почти без текста. Запускаем или пока закрываем `noindex`? (P0-1, P1-7)
4. **Трекеры до согласия** (`_ga`, `_fbp`, `_ym_*` ставятся до выбора в cookie-плашке) — нужна оценка юриста. (P1-13)

---

## 1. Sitemap: сначала генератор, потом удалить статику `P0` · 3–6 ч

**Проблема (P0-1).** С 02.11 `sitemap.xml` и 21 файл `sitemap/sitemap-{en,ru,es,kk,ar}-{static,news,topics,currencies,brokers,entities}-1.xml` отдаёт nginx как статику августа; она перекрывает живой генератор. В отдаваемой карте 996 из 6 126 URL нерабочие, а 26 797 живых URL покрыты на 18,4 %, `zh/ko/de` нет вовсе. Индексный маршрут генератора при этом сам отдаёт `500 DATABASE_ERROR`.

**Что сделать.**
1. **Сначала** починить индексный маршрут генератора: `curl https://theunum.io/Sitemap.xml` (заглавная S обходит статику) сейчас отдаёт `500 {"error":"DATABASE_ERROR"}` с `Cache-Control: public, max-age=3600`.
2. Найти, откуда nginx берёт статические `sitemap.xml` и `sitemap/*.xml` (корень раздачи или `public/` Next.js), удалить; проверить, не кладёт ли их туда сборка (например, `next-sitemap` в `postbuild`).
3. Индекс должен перечислять файлы всех 8 локалей и всех типов: `static, news, topics, analysis, analysis_categories, brokers, coins, crypto_pairs, currencies, indices, stocks, commodities, exchanges`.
4. В генераторе не включать в карту: «мягкие 404» (новости со slug на `-2`), `noindex` (`/blog`, `/quotes/{X}`), редиректы (транслит-темы, 7 категорий аналитики), дубли (`/tools/converter` и `/news` по два раза), темы с 404; файлы `sitemap-de-{coins,crypto_pairs,indices,stocks}-1.xml` — либо наполнить, либо не объявлять (вопрос 3).
5. `lastmod` — из реальной даты изменения, а не одна дата на весь раздел.

**Готово, когда:**
- [ ] `curl -s -o /dev/null -w '%{http_code}' https://theunum.io/Sitemap.xml` → `200` (до удаления статики);
- [ ] у `sitemap.xml` и `sitemap/sitemap-en-static-1.xml` есть `x-powered-by: Express` и нет `Accept-Ranges`;
- [ ] индекс содержит файлы 8 локалей;
- [ ] полный обход sitemap: 0 ответов ≠ 200 и 0 «мягких 404».

**Проверка.**
```bash
curl -s -o /dev/null -w '%{http_code}\n' https://theunum.io/Sitemap.xml
curl -sI https://theunum.io/sitemap.xml | grep -iE 'accept-ranges|x-powered|last-modified'
curl -s https://theunum.io/sitemap.xml | grep -o '<loc>[^<]*' | sed -E 's#.*/sitemap-([a-z]+)-.*#\1#' | sort | uniq -c   # 8 локалей
```

---

## 2. `/de`: юридические страницы и «О нас» отдают 500 `P0` · 1–2 ч

**Проблема (P0-2).** `/de/{privacy-policy, cookie-policy, personal-data-policy, terms-of-use, disclaimer, public-offer, about}` — HTTP 500, 7 из 7.

**Что сделать.** Найти причину в рендере этих маршрутов для `de` (скорее всего, нет записи/перевода в CMS и код падает). До перевода отдавать английский текст с `lang="en"`, но не 500.

**Готово, когда:**
- [ ] все 7 URL отвечают 200.

**Проверка.**
```bash
for p in privacy-policy cookie-policy personal-data-policy terms-of-use disclaimer public-offer about; do
  printf '%s ' $p; curl -s -o /dev/null -w '%{http_code}\n' -H 'Accept-Language: en' https://theunum.io/de/$p; done
```

---

## 3. Реклама и партнёрские ссылки `P1` · 3–5 ч

**Проблема (P1-1).** 11 из 12 ссылок `go.theunum.io/*` на `/en/quotes/crypto` и партнёрские ссылки в 5 статьях аналитики — без `rel="sponsored"` и без пометки «реклама»; в 9 из 47 статей аналитики нет дисклеймера; «Advertising and Partnerships Policy», на которую ссылаются Disclaimer и Terms, — 404; Axi первым в рейтинге брокеров без методики.

**Что сделать.**
1. `rel="sponsored noopener"` на все ссылки, ведущие на `go.theunum.io` (кнопки «Trade on Axi», «Open account», ссылки в статьях) — централизованно в компоненте ссылки.
2. Видимая пометка «Реклама» / «Партнёрская ссылка» у партнёрских блоков и в статьях с такими ссылками.
3. Дисклеймер во всех статьях аналитики (шаблон, а не вручную).
4. Опубликовать страницу рекламной политики по адресу, на который ссылаются Disclaimer и Terms; методику рейтинга брокеров вывести на открытый адрес (сейчас `/en/methodology` уводит на логин). Порядок в рейтинге — по ответу на вопрос 1.

**Готово, когда:**
- [ ] на любой странице нет ссылок на `go.theunum.io` без `sponsored`;
- [ ] страница рекламной политики и методика отвечают 200 без логина.

**Проверка.**
```bash
for p in /en/quotes/crypto /en /en/ratings/brokers /en/analysis/read/how-silver-prices-will-behave-after-fed-rate-hike; do
  printf '%s → ' $p; curl -s -H 'Accept-Language: en' "https://theunum.io$p" | grep -o '<a [^>]*go\.theunum\.io[^>]*>' | grep -vc sponsored; done   # везде 0
```

---

## 4. HTTP/2, кэш статики и число CSS-файлов `P1` · 4–7 ч

**Проблема (P1-2).** Сайт отдаётся только по HTTP/1.1; страница подключает 49–84 `<link rel="stylesheet">` (≈107 CSS-файлов), все блокируют отрисовку; `flags.css` (196 КБ), `cryptofont.css` и `cryptofont.woff` — `Cache-Control: private, no-store`. FCP в мобильной симуляции вырос с 2–3 до 6–8 с.

**Что сделать** (шаги 1–2 — около часа, дают основной выигрыш):
1. Включить HTTP/2 в nginx для `theunum.io` и `api.theunum.io` (`http2 on;` или `listen 443 ssl http2;`).
2. Для `/flags/*`, `/fonts/*`, `/images/*` — `Cache-Control: public, max-age=31536000, immutable` (версия в имени или query при изменении).
3. `flags.css` не подключать глобально: нужный флаг — отдельный SVG по месту; `cryptofont.css` — только на страницах с крипто-иконками, `font-display: swap`.
4. Разобраться, почему один шаблон тянет 50–80 CSS-чанков (`experimental.cssChunking`, глобальные импорты стилей в компонентах) — цель: единицы файлов на страницу.
5. Включить Brotli.

**Готово, когда:**
- [ ] `curl -s -o /dev/null -w '%{http_version}' --http2 https://theunum.io/en` → `2`;
- [ ] у `flags.css`, `cryptofont.css`, `cryptofont.woff` — долгий публичный кэш;
- [ ] на `/en/coin/bnb` меньше 15 `<link rel="stylesheet">`;
- [ ] Lighthouse mobile (`npm run lh` в тулките аудита) на `/en/coin/bnb`: FCP < 3 с.

**Проверка.**
```bash
curl -s -o /dev/null -w '%{http_version}\n' --http2 https://theunum.io/en
for u in /flags/flags.css /fonts/cryptofont.css /fonts/cryptofont.woff; do printf '%s → ' $u; curl -sI https://theunum.io$u | grep -i cache-control; done
curl -s -H 'Accept-Language: en' https://theunum.io/en/coin/bnb | grep -o '<link rel="stylesheet"' | wc -l
```

---

## 5. hreflang: заголовок `Link`, x-default и корень `P1` · 3–5 ч

**Проблема (P1-4).** HTTP-заголовок `Link` подставляет slug текущей страницы во все 8 локалей (6–7 из 8 целей — «мягкие 404»), а в HTML slug'и правильные; x-default в заголовке и HTML разный. Корень без `Accept-Language` → 308 на `/ru`, x-default → `/ru` на 316 из 353 страниц, хотя решено «по умолчанию en». Наборы hreflang у монет и акций рассинхронизированы между локалями (похоже на кэш).

**Что сделать.**
1. Убрать hreflang из HTTP-заголовка `Link` (HTML-версии достаточно) или строить его тем же кодом, что `<link rel="alternate">`.
2. Middleware: без `Accept-Language` или при неподдерживаемом языке — редирект на `/en`; добавить `Vary: Accept-Language`.
3. `alternates.languages['x-default']` — на `en`-версию страницы.
4. Проверить, откуда берутся неполные наборы hreflang у монет и акций (кэш, частичные данные локалей), и строить набор из списка реально существующих переводов.

**Готово, когда:**
- [ ] `curl -s -o /dev/null -w '%{redirect_url}' https://theunum.io/` → `https://theunum.io/en`; с `Accept-Language: ru` — `/ru`;
- [ ] в `curl -sI` статьи нет hreflang в `Link` (или он совпадает с HTML);
- [ ] `x-default` на любой странице — `/en/...`.

**Проверка.**
```bash
curl -s -o /dev/null -w '%{redirect_url}\n' https://theunum.io/
u=https://theunum.io/en/news/read/bcg-institute-by-2030-ai-ecosystem-will-require-26-trillion-annual-spending
curl -sI -H 'Accept-Language: en' $u | grep -i '^link:'
curl -s -H 'Accept-Language: en' $u | grep -o 'hrefLang="x-default" href="[^"]*"'
```

---

## 6. «Мягкие 404» → настоящие 404 `P1` · 2–3 ч

**Проблема (P1-5).** `/news/read`, `/analysis/read`, `/quote`, `/commodity` с несуществующим slug отвечают 200 со страницей «404» (у `/commodity` — даже без `noindex`); на `de` непереведённые статьи — 200 с телом «404» и `index, follow`, и на них ведут hreflang.

**Что сделать.** В этих маршрутах при отсутствии сущности (или её перевода в локали) вызывать `notFound()` до начала стриминга — в `generateMetadata` или в начале `page`, а не рендерить `NotFoundView` со статусом 200. Непереведённую статью не включать в hreflang других локалей.

**Готово, когда:**
- [ ] все URL из проверки отдают 404; существующие статьи и котировки — 200.

**Проверка.**
```bash
for p in /en/news/read/no-such-4f2a9c /en/analysis/read/no-such-4f2a9c /en/quote/NOSUCH.MOEX /en/commodity/no-such-4f2a9c /de/analysis/read/warum-bitcoin-einer-woche-um-10percent-stieg-und-dann-wieder-fiel; do
  printf '%s → ' $p; curl -s -o /dev/null -w '%{http_code}\n' -H 'Accept-Language: en' "https://theunum.io$p"; done
```

---

## 7. Единый построитель метаданных для всех шаблонов `P1` · 4–8 ч

**Проблема (P1-3).** Часть шаблонов собирает `<head>` резервным построителем: статика `zh/ko/de` (59 из 59) — title «UNUM», без description и hreflang; биржи и пары — title без бренда, без hreflang и JSON-LD страницы; у всех 112 криптопар нет hreflang, у 78 из 112 брокеров тоже; `/es/commodity/silver` — без title и canonical.

**Что сделать.**
1. Перевести статические страницы, `/pairs/*`, `/ratings/exchanges/*`, `/ratings/brokers/*`, часть тем на тот же `generateMetadata`, что у карточек монет (title с брендом, description, canonical, полный `alternates.languages`, `BreadcrumbList`).
2. Добавить ключи title/description статических страниц для `zh/ko/de` (переводы — в подзадаче 17).
3. Разобраться, почему у серебра на `es` метаданные не генерируются вовсе.

**Готово, когда:**
- [ ] у `/de`, `/zh/news`, `/ko/tools/converter`, `/de/ratings/brokers` title ≠ «UNUM», есть description и 9 hreflang;
- [ ] у `/en/pairs/btc-usd`, `/en/ratings/exchanges/gate-us`, `/zh/ratings/brokers/axi` есть полный hreflang;
- [ ] у `/es/commodity/silver` есть title, description, canonical.

**Проверка.**
```bash
for p in /de /zh/news /ko/tools/converter /en/pairs/btc-usd /en/ratings/exchanges/gate-us /es/commodity/silver; do
  printf '%s → ' "$p"; curl -s -H 'Accept-Language: en' "https://theunum.io$p" | python3 -c "import sys,re;h=sys.stdin.read().split('</head>')[0];print(re.findall(r'<title>([^<]*)',h), 'desc' if 'name=\"description\"' in h else 'NO-DESC', h.count('hrefLang='))"
done
```

---

## 8. On-page шаблоны: title, H1, description `P1` · 4–6 ч

**Проблема (P1-9).** Title статей обрезан на полуслове у 82 % новостей; `/stock/*` — title, description, H1 = тикер, новости подбираются по строке тикера; H1 товаров — биржевой код; description валютных пар склеен («0.895013.0.894882–0.897399.» на `en/ru/zh`); у пар — 8 знаков в цене и нет «| UNUM»; description монет и акций — одно слово; в description 6 товаров — служебные заметки; одинаковый title у `/coin/bitcoin` и `/news/topic/bitcoin`; title конвертера ≠ H1.

**Что сделать.**
1. Title статей: полный заголовок + « | UNUM»; если длиннее ~60 символов — без бренда, но не резать посреди слова.
2. Акции: title/H1 — название компании (`Raytheon Technologies (RTX)`), новости подбирать по названию/ID компании, а не по строке тикера. Товары: H1 — название товара.
3. Шаблон description валютных пар — вернуть подпись «Day range:» / «Дневной диапазон:» (как на `de`); цены в метаданных — с разумным округлением.
4. Description монет и акций — из данных (имя, тикер, цена, капитализация, ранг, 1 предложение), 120–160 символов; убрать служебные заметки из description товаров.
5. `/coin/bitcoin` — «Bitcoin price (BTC) …», `/news/topic/bitcoin` — «Bitcoin news …»; title конвертера = H1.

**Готово, когда:**
- [ ] у 20 свежих новостей title не обрывается на предлоге или неполном слове;
- [ ] `/en/stock/rtx` — title и H1 с названием компании;
- [ ] description `/en/currency/usd-eur` содержит «Day range:».

---

## 9. Структурированные данные `P1` · 3–5 ч

**Проблема (P1-11).** В `NewsArticle` русской аналитики нет `datePublished` (3 из 5 свежих) и иногда `image`; два конфликтующих `WebSite` на главной; нет `Organization` с логотипом; `Person` автора — «Жека»; `FinancialService.url` брокеров → 404; монеты/акции — `Thing`; относительный `@id`; нет `inLanguage`.

**Что сделать** (готовый JSON-LD — в [claude-seo/findings/schema.md](claude-seo/findings/schema.md)):
1. `datePublished`, `dateModified`, `image` во всех `NewsArticle` всех локалей.
2. Один `WebSite` (только на главной) и одна `Organization` (logo на непрозрачном фоне, юрлицо, sameAs официальных соцсетей); `og:site_name`.
3. `Person` автора с тем же именем, что в подписи, и `url` страницы автора.
4. `FinancialService.url` — на живой URL брокера (`/en/ratings/brokers/{slug}`).
5. Абсолютные `@id`, `inLanguage` по локали.

**Готово, когда:**
- [ ] Rich Results Test для свежей `/ru/analysis/read/…` — Article без ошибок, есть `datePublished`;
- [ ] на главной один `WebSite`; `FinancialService.url` отвечает 200.

---

## 10. Внутренние ссылки и автоссылки `P1` · 3–5 ч

**Проблема (P1-10).** Все 89 внутренних ссылок EN-аналитики ведут на `/ru/` (и 17 в новостях); автоссылки на компании — на одноимённые мем-токены («Apple» → `/ru/coin/apple-2`); пары почти без входящих ссылок; у новостей нет блока связанных материалов.

**Что сделать.**
1. Генератор ссылок в теле статей — на текущую локаль.
2. Автоссылки на компании — на `/stock/*`; на монеты — только из белого списка (топ по капитализации); не ссылаться на сущности с ничтожной капитализацией.
3. Блок «Связанные материалы» в новостях; ссылки на пары с карточек монет и валют.

**Готово, когда:**
- [ ] в EN-статье нет ссылок на `/ru/`; «Apple» ведёт на `/en/stock/aapl` (или не ссылается).

**Проверка.**
```bash
curl -s -H 'Accept-Language: en' https://theunum.io/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks | grep -c 'href="/ru/'   # 0
```

---

## 11. Медиа: свой домен, LCP, картинки для соцсетей и Discover `P1` · 6–9 ч

**Проблема (P1-12, P1-2).** Все медиа и `og:image` раздаются с dev-адреса `pub-…r2.dev` (HTTP/1.1, без кэша); LCP-элемент на всех шаблонах — рекламный фон с `fetchpriority="low"`, грузятся оба варианта темы; у 241 из 353 страниц `og:image` — невидимый на белом `/logo.png`; обложки ≥1200 px только у 4 из 18; нет `max-image-preview:large`; миниатюры грузят `large.webp` без `srcset`.

**Что сделать.**
1. Подключить к бакету R2 собственный домен (например, `media.theunum.io`) с кэшем и HTTP/2; переписать URL медиа, `og:image` и `image` в JSON-LD.
2. Рекламный фон: грузить один вариант темы; либо не делать его LCP-кандидатом (размер/позиция), либо `fetchpriority="high"` + `preload`.
3. Миниатюры — `srcset`/`sizes` под реальный размер карточки; у иллюстраций — `width/height`.
4. `og:image` по умолчанию — 1200×630 на непрозрачном фоне; обложки статей ≥1200 px; `<meta name="robots" content="max-image-preview:large">` на статьях.

**Готово, когда:**
- [ ] в HTML нет `r2.dev`;
- [ ] LCP-элемент в Lighthouse mobile на `/en` — не `ServedBanner-img` (или грузится с высоким приоритетом);
- [ ] `og:image` главной и статьи — ≥1200 px, не `/logo.png`.

---

## 12. Тяжёлый JS, сторонние скрипты и согласие на cookie `P1` · 4–7 ч

**Проблема (P1-2, P1-13).** На mobile TBT 594–1 697 мс, main-thread 7–9 с; GTM, Meta Pixel и Метрика блокируют его на 313–604 мс и стартуют до выбора в cookie-плашке (ставятся `_ga`, `_fbp`, `_ym_*`); HTML отдаётся `no-store` (нет bfcache); CLS на `/en/coin/bitcoin` в mobile 0,132.

**Что сделать.**
1. Загружать аналитику и пиксели только после согласия (Consent Mode v2 для Google) — по ответу юриста (вопрос 4).
2. Тяжёлые виджеты ниже первого экрана — `dynamic(..., { ssr: false })` / lazy; разобрать чанки с наибольшим неиспользуемым JS.
3. HTML: убрать `no-store` там, где страница не персональная (хотя бы `private, max-age=0, must-revalidate`), чтобы работал bfcache.
4. Зарезервировать место под блоки, которые сдвигают `/coin/*` на mobile.

**Готово, когда:**
- [ ] до клика в cookie-плашке нет запросов к `googletagmanager.com`, `facebook.net`, `mc.yandex.*`;
- [ ] Lighthouse mobile `/en/coin/bitcoin`: TBT < 600 мс, CLS < 0,1.

---

## 13. React #418 на `/kk`: относительное время `P1` · 1–2 ч

**Проблема (P1-14).** Время в новостях сервер рисует «8 сағат бұрын», браузер — «-8 h»: в Chrome нет казахских данных `Intl.RelativeTimeFormat`, в Node есть. Отсюда #418 и «-8 h» у посетителей.

**Что сделать.** Для `kk` форматировать относительное время своими строками («{n} минут бұрын», «{n} сағат бұрын», «{n} күн бұрын») — одинаково на сервере и клиенте; либо общий хелпер с fallback на словарь, если `Intl` вернул строку с минусом.

**Готово, когда:**
- [ ] на `/kk` нет `Minified React error #418` (desktop и mobile); время в новостях — по-казахски.

**Проверка.** Консоль на `https://theunum.io/kk` или `npx playwright test tests/sites/theunum-io/smoke.spec.ts -g "/kk"` в тулките аудита.

---

## 14. Индексы `/quotes/{X}` и страницы `/quote/*` `P1` · 2–3 ч

**Проблема (P1-15).** `/quotes/AKAIA` — 200 с `meta refresh 0` на `/quote/AKAIA.INDX`, тот — 308 на `/quote/AKAIA.MOEX`; прокладки в sitemap (63 URL) с `noindex, nofollow`; сами `/quote/*` — `noindex, nofollow`, хотя на них ссылается индексируемый листинг; canonical с «сырым» `^`; title `/quote/*` на русском и без description; на `/en/quotes/*` без JS в `<main>` только «Loading quotes».

**Что сделать.**
1. `/quotes/{X}` — серверный 308 сразу на конечный `/quote/{X}.MOEX`; в sitemap — конечные адреса.
2. Решить, индексировать ли `/quote/*`: если да — убрать `noindex, nofollow`, добавить description и переведённый title; если нет — не ставить на них ссылки из листинга как на основные страницы и не класть в sitemap.
3. Canonical — с закодированным `%5E`.
4. Листинг `/quotes/*`: H1 и таблица — в `<main>` серверного HTML (без скрытого блока).

**Готово, когда:**
- [ ] `curl -sI .../en/quotes/AKAIA` — один 308 сразу на `/en/quote/AKAIA.MOEX`;
- [ ] в sitemap нет `/quotes/{X}`.

---

## 15. Экономический календарь, конвертер, рейтинг брокеров `P1` · 4–8 ч

**Проблема (P1-16).** В календаре FOMC 2026-11-03 повторяется в каждом дне по 10.11, включая выходные; только США; прогнозов нет; числа без форматирования; часовой пояс не указан. На `/en/currency/usd-eur` конвертер — последний блок. Таблица рейтинга брокеров — только на клиенте.

**Что сделать.**
1. Календарь: не размножать событие по дням; показывать часовой пояс; форматировать числа; добавить страны кроме США (источник данных).
2. `/currency/{пара}`: конвертер первым блоком.
3. `/ratings/brokers`: таблица в SSR.

**Готово, когда:**
- [ ] на `/en/tools/economic-calendar` каждое событие — один раз, рядом с временем указан часовой пояс;
- [ ] на `/en/currency/usd-eur` конвертер на первом экране;
- [ ] `curl` `/en/ratings/brokers` — в HTML есть строки таблицы с брокерами.

---

## 16. Доступность (WCAG 2 A/AA) `P1` · 1–2 ч

**Проблема (P1-17).** Красный `#dc2626` на тёмном фоне: `.QuotesLeadersCard-change_down` — 3,4:1, `.QuotePageHeader-delta_down` — 3,98:1 (нужно ≥ 4,5:1); `<div class="MarketQuoteGrid" aria-busy="true" aria-label="Loading">` без роли на `/en/news`.

**Что сделать.** Светлее оттенок красного для текста изменений на тёмной теме (проверить контраст ≥ 4,5:1 на обоих фонах); у `.MarketQuoteGrid` в состоянии загрузки — `role="status"` или убрать `aria-label`.

**Готово, когда:**
- [ ] `npx playwright test -g "a11y"` проходит на `/en/coin/bnb`, `/en/quotes/crypto`, `/en/news` (нарушение `image-alt` на `/ar/charts` — внутри iframe TradingView).

---

## 17. Переводы и язык страниц `P1` · 6–10 ч

**Проблема (P1-6).** `es/kk/ar` — английские title/description статических страниц; юридические страницы и «О нас» на `es/kk/ar/zh/ko` — английский текст под чужим `lang`; блок новостей конвертера на `/en` — русские статьи; бумаги и индексы MOEX с русскими title на всех локалях; товары — английские title, двойной бренд, машинный перевод «Zitate»/«Дәйексөздер»; признаки непроверенного машинного перевода в статьях; служебная русская подпись в `aria-label` рекламного фона.

**Что сделать.**
1. Переводы title/description статических страниц для `es/kk/ar` и `zh/ko/de` (в одном словаре с подзадачей 7).
2. Юридические страницы: перевести или, пока перевода нет, отдавать английскую версию с `lang="en"` и не объявлять её в hreflang как локальную.
3. `.ConverterNews` — передавать `locale` текущей страницы.
4. Бумаги и индексы MOEX — латинское название (из данных биржи) для всех локалей, кроме `ru`.
5. Товары: переводы title; не добавлять бренд, если он уже есть в title из CMS; вычитать машинные переводы «Quotes».
6. `aria-label` рекламного фона — «Реклама: Axi» на языке локали.
7. Редакционно: выборочная вычитка машинных переводов статей носителями (особенно `de`, `kk`).

**Готово, когда:**
- [ ] `npx playwright test -g "русских подписей"` проходит;
- [ ] у `/es/tools/converter`, `/ar/news`, `/kk/charts` title на языке локали;
- [ ] title `/en/stock/gold-2`, `/en/quote/AKAIA.MOEX` без кириллицы; ни в одном title нет двух «UNUM».

---

## 18. Программные страницы: меньше и лучше `P1` · 8–16 ч

**Проблема (P1-7).** Карточки монет, акций, валютных и криптопар на 60–80 % — один шаблонный текст (уникальной части 13–33 %); в индексе мем-токены (`memory`, `company`, `claude`, `apple-2`) и дубли (`bnb` = `binancecoin`, `xrp` = `ripple`); тонкие страницы пар, бирж, агротоваров; на `de` карточки почти пустые; рейтинги бирж при пустых данных.

**Что сделать.**
1. `noindex` (или удаление из каталога) для монет ниже порога капитализации/объёма; 301 с дублей (`binancecoin` → `bnb`, `ripple` → `xrp`).
2. Убрать общий абзац про «акции и индексы» с монет; добавить блоки на данных сущности (диапазон, волатильность, ключевые события, описание проекта из источника).
3. Не публиковать оценку биржи при пустых ключевых данных.
4. `de`-карточки — `noindex` до наполнения (вопрос 3).

**Готово, когда:**
- [ ] `/en/coin/binancecoin` → 301 на `/en/coin/bnb`; `/en/coin/memory` — `noindex` или 404;
- [ ] выборочно 10 карточек монет: общий шаблонный текст < 50 % страницы.

---

## 19. E-E-A-T: авторы, источники, политики, бренд `P1` · 16–32 ч (редакция)

**Проблема (P1-8, P2-12).** Авторы без биографий; «Evgenia Sliv» в подписи и «Жека» на странице автора; новости без ссылок на первоисточники; нет редакционной политики, методики рейтингов, страницы контактов (`/en/contacts` — 404); бренд в четырёх написаниях, нет `Organization`, Wikidata; непрофильные новости.

**Что сделать.**
1. Страницы авторов: имя как в подписи, фото, биография, опыт, соцсети; старые «Editor» — переназначить на реальных авторов или редакцию с описанием.
2. В новостях — ссылки на первоисточники; подзаголовки `h2`.
3. Опубликовать редакционную политику, методику рейтингов брокеров и бирж, страницу контактов (вернуть `/en/contacts` или поправить ссылки и sitemap).
4. Одно написание бренда во всех title, разметке и текстах; карточка организации в Wikidata (отличить от Unum Group, Q143435); ссылки sameAs.
5. Редакционная линия: не публиковать непрофильное (кино, игры) в финансовой ленте под финансовым дисклеймером.

**Готово, когда:**
- [ ] у каждого автора текущих материалов — страница с биографией;
- [ ] в 10 свежих новостях есть ссылка на первоисточник;
- [ ] редакционная политика, методика и контакты отвечают 200 и есть в подвале.

---

## 20. Гигиена и финальная проверка `P2` · 12–15 ч

**Проблема (P2-1 – P2-13).** Мелкие технические и интерфейсные замечания; подробности — в разделе P2 [AUDIT.md](AUDIT.md).

**Что сделать.**
1. HSTS (`Strict-Transport-Security: max-age=31536000; includeSubDomains`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`; скрыть версию nginx (P2-1).
2. robots.txt: продублировать `Disallow` из `*` в именованные группы Googlebot/Yandex (или убрать именованные группы); `?page=` — снять запрет в robots, оставить `noindex, follow` и canonical на себя (P2-2).
3. Корневые `*.xml`/`*.html` и `/charts/{любой slug}` — 404; `http://www` — один редирект сразу на `https://theunum.io`; `/.well-known/*` и `/api/*` — исключить из middleware локали; нормализовать регистр локали (`/EN/` → `/en/`) (P2-3).
4. Мобильный интерфейс: содержательный видимый H1 главной, зоны нажатия ≥ 24 px, компактная cookie-плашка, перенос «Commodities», поле результата конвертера (P2-5).
5. Подзаголовки в теле новостей, H2 у About и тем, порядок заголовков на `/en/analysis` (P2-6).
6. Иллюстрации: осмысленный `alt`, `width/height` (P2-7).
7. «edited» — только при реальной правке; часовой пояс у времени (P2-8).
8. `/ko/analysis/read/article-item` — убрать; разобраться с коллизией slug `-2` у акций (P2-9).
9. Вебвизор: проверить CORS/домен Метрики; Speculation Rules (P2-10, P2-11).
10. `llms.txt`: добавить раздел аналитики, убрать или починить `/llms-full.txt`; явная политика для AI-ботов (P2-13).
11. **Финальная проверка:** после выкатки — повторный сводный аудит (`npm run audit -- theunum.io` + плагин claude-seo) и сверка с этим списком.
