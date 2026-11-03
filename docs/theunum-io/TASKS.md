# Исправления по аудиту theunum.io от 03.11.2026

Задача собрана по результатам повторного технического аудита ([AUDIT.md](AUDIT.md)). Большая часть списка от 05.10 (UNM-246) подтвердилась на живом сайте; ниже — то, что осталось, вернулось или появилось заново. Подзадачи идут в порядке выполнения: сначала sitemap (он откатил индексацию на август), потом быстрые правки, потом крупные работы по скорости и локализации. Каждую можно делать и выкатывать отдельно.

**Общая оценка:** P0 — 3–6 ч, P1 — 23–39 ч, P2 — 4–6 ч.

**Как проверять.** У каждой подзадачи есть команда для самопроверки и критерии «Готово, когда». Все `curl` выполняются с заголовком `Accept-Language: en`, кроме тех, где проверяется именно поведение без него. После выкатки всех подзадач аудит перезапускается целиком (подзадача 10).

## Вопросы владельцу

Подзадачи можно начинать сразу, но от ответов зависит объём sitemap в подзадаче 1.

1. **Валютные пары.** В UNM-247 решено оставить в sitemap все пары, но генератор для `zh/ko/de` сейчас отдаёт 40 пар на локаль (в октябре было 29 070). Сокращение осознанное?
2. **Локаль `de`:** файлы `sitemap-de-coins/crypto_pairs/indices/stocks-1.xml` пустые, хотя страницы открываются. Так задумано?

---

## 1. Вернуть живой sitemap вместо статического снимка `P0` · 3–6 ч

**Проблема.** С 02.11 `sitemap.xml` и 21 файл `sitemap/sitemap-{en,ru,es,kk,ar}-{static,news,topics,currencies,brokers,entities}-1.xml` отдаются nginx как статические файлы (`Accept-Ranges: bytes`, `Last-Modified: Mon, 02 Nov 2026 12:44:35 GMT`, `<lastmod>` внутри — конец августа). Они перекрывают маршрут генератора. Остальные файлы (`sitemap-en-coins-1.xml`, все файлы `zh/ko/de`) отдаёт Express — генератор работает правильно, но индекс на эти файлы не ссылается.

В итоге в отдаваемом sitemap 996 нерабочих URL из 6 126: 810 × `/{loc}/currency/{iso}` (404), 81 «мягкий 404» (`/news/read/*-2`), 69 тем-редиректов, 11 тем 404, 25 × `/tools/events-calendar`, `/tools/stocks-calendar`, `/companies`, `/contacts`, `/brokers`, `/brokers/type/*` (404), плюс 5 × `/blog` с `noindex`. И в нём нет монет (кроме 7), пар, индексов, акций, товаров, аналитики, бирж и вообще локалей `zh/ko/de`.

**Что сделать.**
0. **Сначала** починить индексный маршрут генератора: `curl https://theunum.io/Sitemap.xml` (заглавная S обходит статику) сейчас отдаёт `500 {"error":"DATABASE_ERROR"}`, причём с `Cache-Control: public, max-age=3600`. Без этого шаг 1 заменит устаревший sitemap на ошибку 500.
1. Найти, откуда nginx берёт статические `sitemap.xml` и `sitemap/*.xml` (корень раздачи или `public/` Next.js), и удалить их. Проверить, не кладёт ли их туда шаг сборки (например, `next-sitemap` в `postbuild`) — иначе вернутся со следующей выкаткой.
2. Убедиться, что индекс `sitemap.xml` собирает генератор и он перечисляет файлы всех 8 локалей и всех типов (`static, news, topics, analysis, analysis_categories, brokers, coins, crypto_pairs, currencies, indices, stocks, commodities, exchanges`).
3. В генераторе не включать в sitemap: страницы с `noindex` (`/blog`), «мягкие 404» (новости со slug на `-2`, которых нет в этой локали), редиректы, дубли (`/tools/converter` и `/news` в static сейчас по два раза), темы, которые отдают 404 (`de/news/topic/{ai,crypto,regulation,stock-market}`).

**Готово, когда:**
- [ ] `curl -s -o /dev/null -w '%{http_code}' https://theunum.io/Sitemap.xml` → `200` (до удаления статики);
- [ ] у `sitemap.xml` и `sitemap/sitemap-en-static-1.xml` нет `Accept-Ranges`/nginx-`ETag`, они отдаются генератором;
- [ ] индекс содержит файлы всех 8 локалей, включая `coins`, `crypto_pairs`, `stocks`, `analysis`, `exchanges`;
- [ ] в sitemap нет URL `/currency/{трёхбуквенный код}`, `events-calendar`, `stocks-calendar`, `/companies`, `/contacts`, `/brokers`, `/brokers/type/*`, `/blog`;
- [ ] полный обход sitemap даёт 0 ответов, отличных от 200, и 0 «мягких 404».

**Проверка.**
```bash
curl -sI https://theunum.io/sitemap.xml | grep -iE 'accept-ranges|x-powered|last-modified'
curl -s https://theunum.io/sitemap.xml | grep -o '<loc>[^<]*' | sed -E 's#.*/sitemap-([a-z]+)-.*#\1#' | sort | uniq -c   # 8 локалей
curl -s https://theunum.io/sitemap/sitemap-en-static-1.xml | grep -cE 'events-calendar|stocks-calendar|/companies|/contacts|/brokers<|/blog<'   # 0
```

---

## 2. Метаданные статических страниц `zh`, `ko`, `de` `P1` · 3–5 ч

**Проблема.** На главной, `/news`, `/tools/converter`, `/ratings/brokers`, `/ratings/exchanges` этих локалей `<title>` — просто «UNUM», нет `meta description`, нет ни одного `hreflang`. Карточки сущностей (`/de/coin/bitcoin` и т.п.) в порядке. Отдельно `/es/commodity/silver` отдаётся без `<title>`, canonical и description вообще.

**Что сделать.**
1. Найти, откуда `generateMetadata` статических маршрутов берёт title/description для `en/ru/es/kk/ar`, и добавить переводы для `zh`, `ko`, `de` (судя по поведению — не хватает ключей в словаре, и срабатывает дефолт «UNUM»).
2. Подключить к этим маршрутам тот же построитель `alternates.languages`, что у карточек.
3. Разобраться, почему у серебра на `es` метаданные не генерируются вовсе (у остальных семи локалей и у других товаров на `es` всё есть).

**Готово, когда:**
- [ ] у `/{zh,ko,de}`, `/{zh,ko,de}/news`, `/tools/converter`, `/ratings/brokers`, `/ratings/exchanges` свой переведённый title, description и 9 hreflang;
- [ ] у `/es/commodity/silver` есть title, description и canonical на себя.

**Проверка.**
```bash
for p in /de /zh/news /ko/tools/converter /de/ratings/brokers /es/commodity/silver; do
  printf '%s → ' "$p"; curl -s -H 'Accept-Language: en' "https://theunum.io$p" | python3 -c "import sys,re;h=sys.stdin.read().split('</head>')[0];print(re.findall(r'<title>([^<]*)',h), 'desc' if 'name=\"description\"' in h else 'NO-DESC', h.count('hrefLang='))"
done
```

---

## 3. Локаль по умолчанию `en`: корень, x-default и недостающий hreflang `P1` · 2–4 ч

**Проблема.** В UNM-247 решено: язык по браузеру, по умолчанию `en`. Сейчас корень `/` без `Accept-Language` уводит на `/ru` (308), а `x-default` у 316 из 353 проверенных страниц указывает на `/ru/...`. Googlebot ходит без `Accept-Language`. Кроме того, hreflang нет совсем у `/pairs/*`, `/quotes/{индекс}`, части `/ratings/brokers/*` и `/ratings/exchanges/*` на `zh/ko/de`.

**Что сделать.**
1. В middleware: если `Accept-Language` отсутствует или не совпадает ни с одной из 8 локалей — редирект на `/en`.
2. `alternates.languages['x-default']` — на `en`-версию страницы.
3. Подключить построитель hreflang к маршрутам `/pairs/[pair]`, `/quotes/[index]` (если прокладка остаётся, см. подзадачу 6), `/ratings/brokers/[slug]`, `/ratings/exchanges/[slug]` на всех локалях.

**Готово, когда:**
- [ ] `curl -s -o /dev/null -w '%{redirect_url}' https://theunum.io/` → `https://theunum.io/en`;
- [ ] с `Accept-Language: ru` корень по-прежнему ведёт на `/ru`;
- [ ] `x-default` на любой странице указывает на `/en/...`;
- [ ] у `/en/pairs/btc-usd`, `/zh/ratings/brokers/axi`, `/de/ratings/exchanges/gate-us` есть полный набор hreflang.

**Проверка.**
```bash
curl -s -o /dev/null -w '%{redirect_url}\n' https://theunum.io/
curl -s -o /dev/null -w '%{redirect_url}\n' -H 'Accept-Language: ru-RU,ru;q=0.9' https://theunum.io/
for p in /en/coin/bitcoin /en/pairs/btc-usd /zh/ratings/brokers/axi; do
  printf '%s → ' "$p"; curl -s -H 'Accept-Language: en' "https://theunum.io$p" | grep -o 'hrefLang="x-default" href="[^"]*"' || echo 'нет hreflang'
done
```

---

## 4. Несуществующие новости, статьи и котировки должны отдавать 404 `P1` · 2–3 ч

**Проблема.** `/{loc}/news/read/{slug}`, `/{loc}/analysis/read/{slug}`, `/{loc}/quote/{тикер}` для несуществующего slug отвечают **200** со страницей «404» и `noindex` («мягкий 404»). Остальные разделы честно отдают 404.

**Что сделать.** В этих трёх маршрутах при отсутствии сущности вызывать `notFound()` до начала стриминга (в `generateMetadata` или в начале `page`), а не рендерить `NotFoundView` внутри страницы со статусом 200.

**Готово, когда:**
- [ ] все три URL ниже отдают 404;
- [ ] существующие статьи и котировки по-прежнему 200.

**Проверка.**
```bash
for p in /en/news/read/no-such-article-4f2a9c /en/analysis/read/no-such-article-4f2a9c /en/quote/NOSUCH.MOEX /en/news/read/korporatsiya-softbank-group-planiruet-razmeschenie-obligatsiy-na-summu-do-20-2; do
  printf '%s → ' "$p"; curl -s -o /dev/null -w '%{http_code}\n' -H 'Accept-Language: en' "https://theunum.io$p"
done
```

---

## 5. React #418 на `/kk`: относительное время новостей `P1` · 1–2 ч

**Проблема.** На `/kk` ошибка гидратации #418. Время в блоках новостей (`.ArticleItemMeta-date`, `.HomeLatestNewsItem-date`, `.HomePopularItem-date`) сервер рисует «8 сағат бұрын», браузер — «-8 h»: в Chrome нет казахских данных `Intl.RelativeTimeFormat` (`new Intl.RelativeTimeFormat('kk').format(-8,'hour')` → «-8 h»), а в Node на сервере есть. Казахские посетители видят «-8 h».

**Что сделать.** Для `kk` форматировать относительное время своими строками («{n} минут бұрын», «{n} сағат бұрын», «{n} күн бұрын») вместо `Intl.RelativeTimeFormat` — одинаково на сервере и клиенте. Проще всего — общая функция для всех локалей с fallback на свой словарь, если `Intl` вернул строку с минусом.

**Готово, когда:**
- [ ] на `/kk` в консоли нет `Minified React error #418` (desktop и mobile);
- [ ] в новостях на `/kk` после гидратации время по-казахски, а не «-N h».

**Проверка.** Открыть `https://theunum.io/kk` в Chrome, консоль; либо `npx playwright test tests/sites/theunum-io/smoke.spec.ts -g "/kk"`.

---

## 6. Индексы: прокладка `/quotes/{индекс}` и цепочка редиректов `P1` · 2–3 ч

**Проблема.** `/{loc}/quotes/AKAIA` отдаёт 200 с `<meta refresh 0>` на `/quote/AKAIA.INDX`, а тот — 308 на `/quote/AKAIA.MOEX`. У прокладки title «UNUM», нет description, H1 и hreflang, `noindex, nofollow`; при этом эти URL лежат в `sitemap-*-indices-1.xml`. У конечной `/en/quote/AKAIA.MOEX` title на русском и нет description.

**Что сделать.**
1. `/quotes/{индекс}` — серверный 308 сразу на конечный `/quote/{X}.MOEX` (без промежуточного `.INDX`).
2. В `sitemap-*-indices` класть конечные адреса `/quote/{X}.MOEX`.
3. Canonical у `/quote/*` — на `.MOEX`-адрес, description — шаблонный, как у акций.

**Готово, когда:**
- [ ] `curl -sI .../en/quotes/AKAIA` → один 308 сразу на `/en/quote/AKAIA.MOEX`;
- [ ] в sitemap индексов нет `/quotes/`-адресов;
- [ ] у `/en/quote/AKAIA.MOEX` есть description.

**Проверка.**
```bash
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' -H 'Accept-Language: en' https://theunum.io/en/quotes/AKAIA
curl -s https://theunum.io/sitemap/sitemap-en-indices-1.xml | grep -o '<loc>[^<]*' | head -3
```

---

## 7. Доступность: контраст красного и `aria-label` на `div` `P1` · 1–2 ч

**Проблема** (axe, WCAG 2 A/AA):
- красный `#dc2626` на тёмном фоне: `.QuotesLeadersCard-change_down` на `#1a2025` — 3,4:1 (`/en/quotes/crypto`), `.QuotePageHeader-delta_down` на `#0b0f12` — 3,98:1 (`/en/coin/bnb`); нужно ≥ 4,5:1;
- `<div class="MarketQuoteGrid" aria-busy="true" aria-label="Loading">` без роли (`/en/news`) — `aria-label` на `div` без роли запрещён.

**Что сделать.**
1. Светлее оттенок красного для текста изменений на тёмной теме (например, `#f05252` даёт ≥ 4,5:1 на обоих фонах — проверить в контраст-чекере).
2. `.MarketQuoteGrid` в состоянии загрузки — `role="status"` (или убрать `aria-label`).

**Готово, когда:**
- [ ] `npx playwright test -g "a11y"` проходит на `/en/coin/bnb`, `/en/quotes/crypto`, `/en/news` (нарушение `image-alt` на `/ar/charts` — внутри iframe TradingView, это не наш код).

---

## 8. Непереведённый контент `P1` · 4–8 ч

**Проблема.**
- на `/en/tools/converter` блок `.ConverterNews` показывает русские новости (запрос новостей без `locale` или с `ru`);
- российские бумаги и индексы MOEX с русскими title на всех локалях: `/en/stock/gold-2` → «БПИФ Золото.Биржевой УК ВИМ», `/en/quote/AKAIA.MOEX` → «Расчётная цена одного пая…»;
- на `ar/es/kk` title статических разделов английские и совпадают с `en` («Currency converter | UNUM», «News | UNUM», «Charts | UNUM» и ещё 14 групп);
- товары: английские title на `es/kk/ar/zh/ko` («Coffee Arabica price»), «Corn price» на `ru`; двойной бренд «… | Unum | UNUM», «… | UNUM | UNUM»;
- `aria-label` ссылки рекламного фона — служебная русская подпись «Axi · Сквозной — фон контента (skin) · 16 кат.» (у картинки `alt=""`, это правильно).

**Что сделать.**
1. `.ConverterNews` — передавать `locale` текущей страницы.
2. Для бумаг и индексов MOEX — латинское название (поле `shortName`/`latName` из данных биржи, если есть) для всех локалей, кроме `ru`.
3. Переводы title/description статических разделов для `ar/es/kk` (в одном словаре с подзадачей 2).
4. Товары: переводы title; убрать добавление бренда, если title из CMS уже его содержит.
5. Баннер: в `aria-label` ссылки — переведённая понятная подпись («Реклама: Axi» на языке локали) вместо служебной метки кампании.

**Готово, когда:**
- [ ] `npx playwright test -g "русских подписей"` проходит;
- [ ] title `/en/stock/gold-2`, `/en/quote/AKAIA.MOEX` без кириллицы;
- [ ] у `/es/tools/converter`, `/ar/news`, `/kk/charts` title на языке локали;
- [ ] ни в одном title нет двух «UNUM».

---

## 9. Скорость: HTTP/2, кэш статики, CSS и LCP `P1` · 8–12 ч

**Проблема.** Performance 28–34 (в октябре 28–45). LCP немного снизился, но **FCP ухудшился с 2,1–2,9 с до 6,0–8,2 с**. После того как убрали инлайновый `<style>`, страница подключает 61 `<link rel="stylesheet">` — 107 файлов CSS, все блокируют отрисовку, а сервер отдаёт всё **только по HTTP/1.1**. `/flags/flags.css` (196 КБ, 265 флагов в data-URI), `/fonts/cryptofont.css` (92 КБ) и `/fonts/cryptofont.woff` (223 КБ) отдаются с `Cache-Control: private, no-store` и скачиваются заново на каждой странице. LCP-элемент — по-прежнему рекламный фон `<img class="ServedBanner-img">` с `pub-…r2.dev` (тоже HTTP/1.1), Render Delay 2,8–18 с. Вес страниц 2,1–4,5 МБ: превью новостей `large.webp` по 166–341 КБ.

**Что сделать** (в порядке отдачи):
1. Включить HTTP/2 в nginx для `theunum.io` и `api.theunum.io` (`http2 on;` или `listen 443 ssl http2;`).
2. Для `/flags/*`, `/fonts/*`, `/images/*` — `Cache-Control: public, max-age=31536000, immutable` (с версией в имени или query при изменении) вместо `private, no-store`.
3. `flags.css` не подключать глобально: флаги — отдельными SVG по месту или `<img src="/flags/xx.svg">`; `cryptofont.css` — только на страницах с крипто-иконками, `font-display: swap`.
4. Проверить настройки сборки CSS (`experimental.cssChunking` / `optimizeCss` в Next.js) — 107 файлов на страницу для одного шаблона слишком много; цель — единицы файлов.
5. Фон-баннер: отдавать со своего домена/CDN по HTTP/2, `fetchpriority="high"`; превью новостей — `srcset`/`sizes` под реальный размер карточки.

**Готово, когда:**
- [ ] `curl -s -o /dev/null -w '%{http_version}' --http2 https://theunum.io/en` → `2`;
- [ ] у `flags.css`, `cryptofont.css`, `cryptofont.woff` долгий публичный кэш;
- [ ] Lighthouse в мобильном профиле (`npm run lh`, по умолчанию mobile) на `/en/coin/bnb`, `/en/tools/converter`, `/en/quotes`: FCP < 2,5 с, LCP < 4 с, Performance ≥ 50.

**Проверка.**
```bash
curl -s -o /dev/null -w '%{http_version}\n' --http2 https://theunum.io/en
for u in /flags/flags.css /fonts/cryptofont.css /fonts/cryptofont.woff; do printf '%s → ' $u; curl -sI https://theunum.io$u | grep -i cache-control; done
curl -s -H 'Accept-Language: en' https://theunum.io/en/coin/bnb | grep -o '<link rel="stylesheet"' | wc -l
```
В тулките аудита: `LH_URLS=/en/coin/bnb,/en/tools/converter,/en/quotes npm run lh`.

---

## 10. Мелкие исправления и финальная проверка `P2` · 4–6 ч

- Description валютных пар на `en` и `ru`: вернуть подпись «Day range:» / «Дневной диапазон:» — сейчас «exchange rate: 0.895013.0.894882–0.897399.».
- `/en/pairs/btc-usd`: title без «| UNUM» и 8 знаков после запятой в description («77,526.23089181»).
- Убрать служебную статью `/ko/analysis/read/article-item`.
- Slug'и акций с суффиксом `-2` (`gold-2`, `sie-2`, `6758-2`, `near-2`) — разобраться с коллизией; если меняются, старые адреса — 308 на новые.
- Финальная проверка: перезапустить аудит целиком (`npm run audit -- theunum.io`) и сверить с этим списком.
