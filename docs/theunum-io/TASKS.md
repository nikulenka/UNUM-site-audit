# Исправления по аудиту theunum.io от 05.10.2026

Задача собрана по результатам технического аудита ([AUDIT.md](AUDIT.md)). В ней 13 подзадач в порядке выполнения: сначала то, что мешает индексации (P0), потом быстрые правки, потом крупные работы по скорости. Каждую подзадачу можно делать и выкатывать отдельно.

**Общая оценка:** P0 — 11–18 ч, P1 — 33–54 ч, P2 — 7–10 ч.

**Как проверять.** У каждой подзадачи есть команда для самопроверки и критерии «Готово, когда». Все `curl` выполняются с заголовком `Accept-Language: en`, иначе корень уводит на `/ru`. После выкатки всех подзадач аудит перезапускается целиком (подзадача 13).

## Решения владельца, нужные до старта

От них зависят подзадачи 4 (sitemap) и 7 (hreflang). Остальные можно начинать сразу.

1. **Локаль по умолчанию — `en` или `ru`?** Сейчас корень без `Accept-Language` уводит на `/ru`, `x-default` внутренних страниц ведёт на `/ru`, а `<html lang>` и canonical по умолчанию — `en`.
2. **`/tools/stocks-calendar` (500) и `/tools/events-calendar` (404)** — доделывать или убирать из sitemap?
3. **Валютные пары `/currency/*`: 29 070 × 7 = 203 490 URL.** Оставляем всё в sitemap или только ходовые пары (условно топ-200), а остальные помечаем `noindex`?
4. **`/en/commodity/*` отдаёт 404**, хотя на остальных шести локалях раздел работает. Так задумано?

---

## 1. Canonical должен указывать на саму страницу `P0` · 3–5 ч

**Проблема.** На карточках сущностей canonical ведёт на корень локали, а не на саму страницу, поэтому поисковик считает их дублями главной. Затронуто:

| Шаблон | Где сломано | Пример |
|---|---|---|
| `/{loc}/coin/[slug]` | почти все, все локали | `/en/coin/bnb` → `https://theunum.io/en` |
| `/{loc}/currency-pairs/[pair]` | все, все локали | `/en/currency-pairs/a-jpy` → `/en` |
| `/{loc}/quotes/[symbol]` | все, все локали (и `/en/quotes/AKAIA.MOEX`) | `/en/quotes/akaia` → `/en` |
| `/{loc}/stock/[slug]` | все, кроме `en` | `/ar/stock/gold-2` → `/ar` |
| `/{loc}/ratings/brokers/[slug]` | часть брокеров на `es/kk/ar/zh/ko` (`plus500`, `avatrade`, `admirals`, `deriv`) | `/es/ratings/brokers/plus500` → `/es` |
| `/{loc}/tools/converter` | `zh`, `ko` | `/ko/tools/converter` → `/ko` |

По паттерну похоже на fallback в `generateMetadata`: когда у сущности нет данных для локали, `alternates.canonical` падает на корень локали.

**Что сделать.**
1. Найти общий хелпер или fallback, который строит `alternates.canonical` для этих шаблонов.
2. Строить canonical из фактического пути запроса: `https://theunum.io/{loc}/{раздел}/{slug}`. Fallback на корень локали убрать.
3. Если для локали у сущности нет перевода, всё равно ставить canonical на саму страницу. Скрывать страницу или нет — отдельное решение, но не через canonical на главную.

**Готово, когда:**
- [ ] у всех URL из таблицы canonical совпадает с собственным адресом страницы;
- [ ] на `en`-версиях, где сейчас всё правильно (`/en/stock/*`, `/en/ratings/brokers/*`, `/en/currency/*`), ничего не поменялось.

**Проверка.**
```bash
for p in /en/coin/bnb /en/currency-pairs/a-jpy /en/quotes/AKAIA.MOEX /ar/stock/gold-2 /es/ratings/brokers/plus500 /ko/tools/converter; do
  printf '%s → ' "$p"; curl -s -H 'Accept-Language: en' "https://theunum.io$p" | grep -o '<link rel="canonical" href="[^"]*"'
done
```

---

## 2. Canonical новостей указывает на slug, который отдаёт 404 `P0` · 2–4 ч

**Проблема.** У части переведённых статей canonical содержит другой, устаревший или исходный slug, а по нему 404:

| Страница (200) | Canonical (404) |
|---|---|
| `/ru/news/read/pump-stalkivaetsya-s-dlinnymi-likvidatsiyami-na-83-mln-posle-padeniya-tseny` | `/ru/news/read/pump-stalkivaetsya-s-dlinymi-likvidatsiyami` |
| `/ru/news/read/tsena-immutable-vyrosla-na-13percent-na-fone-rosta-torgovogo-obema-na-105percent` | `/ru/news/read/immutable-imx-price-surge` |
| `/ru/news/read/investory-vyvodyat-milliardy-iz-fonda-blackrock-kak-v-2008-godu` | `/ru/news/read/blackrock-investors-withdraw-billions` |
| `/ru/news/read/cohere-anonsirovala-north-2-novuyu-platformu-dlya-ii-agentov` | `/ru/news/read/cohere-anonsirovala-north-2-novuyu-platformu-dlya-ai-agentov` |

В выборке это примерно 5 % новостей. Похоже, canonical берётся из отдельного поля статьи (`canonical`, `originalSlug` или подобного), которое не обновляется при смене slug.

**Что сделать.**
1. Для `/{loc}/news/read/[slug]` и `/{loc}/analysis/read/[slug]` строить canonical из текущего slug статьи в текущей локали.
2. Если поле canonical в CMS нужно для кросс-доменных перепечаток, использовать его только когда оно указывает на другой домен.
3. Старые slug из таблицы перенаправлять 308 на актуальные (если API умеет искать статью по прежнему slug).
4. Отдельно разобраться со служебным slug `article-item` у статей `zh`/`ko` (`/ko/analysis/read/article-item`): у статьи должен быть нормальный slug.

**Готово, когда:**
- [ ] у статей из таблицы canonical равен собственному URL;
- [ ] запрос на любой canonical-URL новости отдаёт 200.

**Проверка.**
```bash
u=/ru/news/read/investory-vyvodyat-milliardy-iz-fonda-blackrock-kak-v-2008-godu
c=$(curl -s "https://theunum.io$u" | grep -o '<link rel="canonical" href="[^"]*"' | sed 's/.*href="//;s/"//')
echo "$c"; curl -s -o /dev/null -w '%{http_code}\n' "$c"   # ожидается собственный URL и 200
```

---

## 3. Ошибка гидратации React #418: время в экономическом календаре `P0` · 2–3 ч

**Проблема.** `Minified React error #418` на главной каждой локали (`/en`, `/ru`, `/es`, `/kk`, `/ar`, `/zh`, `/ko`) и на `/en/tools/economic-calendar`. Причина установлена: время событий в таблице календаря (`.EconomicCalendarTable`, она же стоит на главной) сервер рендерит в UTC, а клиент — в часовом поясе браузера. При поясе `America/New_York` SSR даёт `12:00, 12:30, 15:00`, клиент — `08:00, 08:30, 11:00`. Тексты расходятся, и React перерисовывает всё дерево на клиенте.

**Что сделать** (один из вариантов):
- **(рекомендуется)** на сервере выводить время в фиксированном поясе с явной подписью (`12:00 UTC`), а в локальное время переводить уже после монтирования (`useEffect` + state) или в отдельном клиентском компоненте, который не рендерится на сервере;
- либо определять пояс посетителя заранее (cookie с `Intl.DateTimeFormat().resolvedOptions().timeZone`, выставляемая при первом визите) и рендерить на сервере уже в этом поясе.

`suppressHydrationWarning` на ячейке времени уберёт ошибку, но посетитель всё равно сначала увидит неверное время. Как единственное решение не подходит.

**Готово, когда:**
- [ ] в консоли `/en`, `/ru`, `/en/tools/economic-calendar` нет `#418` в браузере с поясом, отличным от UTC (проверить хотя бы `America/New_York` и `Europe/Moscow`);
- [ ] время событий в календаре после загрузки соответствует поясу посетителя или явно подписано как UTC.

**Проверка.** DevTools → Sensors → Location → выбрать город не в UTC → перезагрузить `/en` → в консоли не должно быть ошибки #418.

---

## 4. Почистить sitemap от битых и перенаправляющих URL `P0` · 4–6 ч

**Проблема.** В sitemap есть URL с ответами 404, 500 и 308. На всех семи локалях:

| URL | Ответ | Что делать |
|---|---|---|
| `/{loc}/brokers` | 404 | убрать (живой адрес — `/{loc}/ratings/brokers`) или поставить 308 туда |
| `/{loc}/brokers/type/{forex,cfd,stocks}` | 404 | убрать из `sitemap-*-brokers` |
| `/{loc}/companies`, `/{loc}/contacts` | 404 | убрать из `sitemap-*-static` |
| `/{loc}/tools/events-calendar` | 404 | по решению владельца (вопрос 2) |
| `/{loc}/tools/stocks-calendar` | **500** | починить страницу или убрать (вопрос 2); 500 не должно быть в любом случае |
| `/{loc}/news/topic/{транслит}` (`krizis`, `aktsii`, `koding`, `tseny`… — 32 из 141 в `en`) | 308 | отдавать в sitemap конечный английский slug (`crisis`, `stock-market`…) |
| `/en/news/topic/{ai,crypto,economy,tehnologiya}` | 404 | убрать или завести темы |
| `/ar/analysis/read/why-bitcoins-price-changes-how-read-news-understand-market-reaction-ar` | 404 | генерировать sitemap только из опубликованных статей |
| `/{loc}/quotes/{akaia,imoex,rtsi,…}` | 200 + `<meta refresh>` на `/quotes/AKAIA.MOEX` | отдавать в sitemap конечный URL (см. подзадачу 6) |

**Что сделать.**
1. В генераторе sitemap включать только маршруты, которые реально существуют. Для статических — whitelist, для сущностей — только записи со статусом «опубликовано» в данной локали.
2. Для тем отдавать канонический slug, а не исторический.
3. Желательно добавить в CI или cron проверку: выборка из sitemap, у каждого URL должно быть ровно 200.

**Готово, когда:**
- [ ] ни один URL из `sitemap-*-static`, `sitemap-*-brokers`, `sitemap-*-topics` не отдаёт 404, 500 или 3xx;
- [ ] `/en/tools/stocks-calendar` не отдаёт 500.

**Проверка.**
```bash
for t in static-1 brokers-1 topics-1; do
  curl -s "https://theunum.io/sitemap/sitemap-en-$t.xml" | grep -o '<loc>[^<]*' | sed 's/<loc>//' |
  while read u; do s=$(curl -s -o /dev/null -w '%{http_code}' -H 'Accept-Language: en' "$u"); [ "$s" != 200 ] && echo "$s $u"; done
done   # вывод должен быть пустым
```

---

## 5. Открыть `/_next/` в robots.txt `P1` · 0,5 ч

**Проблема.** В `robots.txt` стоит `Disallow: /_next/`. Googlebot не может загрузить JS и CSS сайта, поэтому при рендере видит неоформленную страницу без клиентской навигации.

**Что сделать.** Удалить строку `Disallow: /_next/`. Если цель была скрыть служебные пути, оставить `Disallow` только для них, но не для `/_next/static/`.

**Готово, когда:**
- [ ] `curl -s https://theunum.io/robots.txt | grep _next` ничего не выводит или выводит только `Allow`;
- [ ] в Search Console → «Проверка URL» → «Проверить страницу на сайте» скриншот `/en` отрисован со стилями.

---

## 6. Убрать страницы-прокладки с `<meta refresh>` `P1` · 3–4 ч

**Проблема.**
- `/{loc}/charts` и `/{loc}/quotes` отдают 200 со страницей, у которой `<meta http-equiv="refresh" content="1;url=/{loc}/charts/crypto">` и нет H1;
- `/{loc}/quotes/{индекс}` (`akaia`, `imoex`, `rtsi`, `moexfn`, `2xofz`…) отдают 200 с `<meta refresh content="0;url=/en/quotes/AKAIA.MOEX">`, title «UNUM», общим description сайта и без H1. На целевой странице `AKAIA.MOEX` тоже общий description.

**Что сделать.**
1. `/charts` и `/quotes`: серверный 308 на `/crypto` (через `redirect()` в page или правило в `next.config` / middleware), либо полноценная обзорная страница со своим H1 и контентом. Meta refresh убрать.
2. `/quotes/{индекс}`: серверный 308 на канонический символ (`/quotes/AKAIA.MOEX`) либо сразу отдавать страницу инструмента по короткому slug.
3. На странице инструмента (`/quotes/[symbol]`): свой title (`Название (ТИКЕР) — котировки | UNUM`), свой description, canonical на себя (см. подзадачу 1), H1 уже есть.

**Готово, когда:**
- [ ] `curl -sI https://theunum.io/en/charts` отдаёт `308` с `location: /en/charts/crypto` (или 200 без `refresh`);
- [ ] `curl -sI https://theunum.io/en/quotes/akaia` отдаёт `308`;
- [ ] `grep -c 'http-equiv="refresh"'` по HTML этих страниц даёт 0.

---

## 7. Привести hreflang и x-default в порядок `P1` · 4–6 ч

Зависит от подзадачи 1 и от ответа на вопрос 1 (локаль по умолчанию).

**Проблема.**
- главные `/en`, `/ru`, `/es` перечисляют в hreflang только себя и каждая называет себя `x-default`, а `/ko` перечисляет все 7 локалей с `x-default` → `/ru`;
- на карточках (`coin`, `currency-pairs`, `stock`, `quotes`) hreflang ведёт на корни локалей (`https://theunum.io/ru`), а не на ту же сущность в другой локали;
- у тем новостей hreflang ведёт на транслит-slug, который редиректит (`/en/news/topic/crisis` → `ru`: `/ru/news/topic/krizis` → 308);
- у 45 страниц (часть валют, тем, монет) hreflang указывает только на саму страницу.

**Что сделать.**
1. Один общий хелпер `buildAlternates(pathWithoutLocale)`, который для каждой из 7 локалей возвращает `https://theunum.io/{loc}{path}` и `x-default` на локаль по умолчанию. Использовать во всех шаблонах, включая главную.
2. Для сущностей, у которых в части локалей нет страницы, исключать эти локали из списка, а не подставлять корень локали.
3. Пути в hreflang строить из канонических slug (без редиректов).
4. Сделать `x-default`, корневой редирект `/` и `<html lang>` по умолчанию консистентными по решению владельца.

**Готово, когда:**
- [ ] на `/en`, `/ru`, `/ko` одинаковый набор из 7 hreflang и один и тот же `x-default`;
- [ ] на `/en/coin/bnb` hreflang `ru` = `https://theunum.io/ru/coin/bnb`;
- [ ] ни один URL в hreflang не отдаёт 3xx или 404.

**Проверка.**
```bash
for p in /en /ru /ko /en/coin/bnb /en/news/topic/crisis; do echo "== $p"; curl -s -H 'Accept-Language: en' "https://theunum.io$p" | grep -oi '<link[^>]*hreflang[^>]*>'; done
```

---

## 8. Блок «похожие статьи» в аналитике: русский slug категории для всех локалей `P1` · 1–2 ч

**Проблема.** На `/ar/analysis/read/...` (и других не-`ru` локалях) фронт запрашивает `GET https://api.theunum.io/api/v1/articles?...&locale=ar&categorySlug=kriptovalyutnyy-rynok&...` и получает 404 «Category not found». Блок пустой, в консоли ошибка «Ошибка при загрузке articles: Category not found».

**Что сделать.** Передавать в API slug категории для текущей локали (или ID категории вместо slug). Если категории в локали нет, не делать запрос и не показывать блок.

**Готово, когда:**
- [ ] на `/ar/analysis/read/ma-althy-syhdth-llbytkwyn-awaml-alnmw-almkhatr-wthlathh-synarywhat-llashhr` в Network нет 404 на `/api/v1/articles`, блок заполнен или скрыт;
- [ ] в консоли нет «Category not found».

---

## 9. Русские тексты и форматы на других локалях `P1` · 6–10 ч

**Проблема.**
- На `/en` (главная, конвертер) в блоках новостей и аналитики кириллица: имена авторов («Ксения Пивнева»), подписи категорий («Криптовалюта»), куски анонсов.
- Числа на `/en` в русском формате: `+0,25 %`, `-1,32 %` (классы `.MarketQuoteCard-change`, `.ConverterQuotes-change`, `.MarketQuoteSummary-change`).
- Названия российских бумаг в title на всех локалях по-русски: `/en/stock/gold-2` → «БПИФ Золото.Биржевой УК ВИМ», `/en/stock/safe-2` → «БПИФ Первая Консерватив», `/ar/stock/rost-2` → «РОСИНТЕР РЕСТОРАНТС (ПАО)».
- Одинаковые title и description на всех локалях: «Axi | TheUnum», «XRP | UNUM», «Currency converter | UNUM» (на `ar`/`es`/`kk`), «Charts | UNUM», «Quotes | UNUM» — 25 групп дублей title, 13 групп дублей description.
- Бренд в title непоследовательный: где-то «| UNUM», где-то «| TheUnum».

**Что сделать.**
1. Форматирование чисел и процентов: `Intl.NumberFormat(locale, ...)` с локалью из маршрута, без захардкоженного `ru-RU`. Знак процента — тоже через `style: 'percent'` или по правилам локали.
2. Блоки новостей и аналитики на странице локали X должны запрашивать статьи с `locale=X`, авторов и категории — с переводом (или транслитерацией имени автора для латинских локалей).
3. Для бумаг MOEX выводить в title латинское название или тикер, если перевода нет.
4. Шаблоны title и description для конвертера, графиков, котировок, брокеров — через словарь i18n.
5. Выбрать одно написание бренда в title.

**Готово, когда:**
- [ ] на `/en` и `/en/tools/converter` нет кириллицы в видимом тексте (`document.body.innerText` без `[А-Яа-яЁё]`);
- [ ] на `/en` проценты выглядят как `+0.25%`;
- [ ] `/es/tools/converter` и `/en/tools/converter` имеют разные title.

---

## 10. Доступность (WCAG 2 A/AA) `P1` · 4–6 ч

**Проблема и что сделать:**

| Нарушение | Где (селектор) | Исправление |
|---|---|---|
| Контраст 2,31:1 | `.CookieAlert-policy` — ссылка «Cookie Policy» (`#545454` на `#151a1e`) | цвет не темнее `#8a8a8a` (≥ 4,5:1) |
| Контраст 2,91:1 | имена авторов: `.HomeLatestNewsItem-author`, `.ConverterNews-author` (`#636363`) | то же |
| Контраст 4,04:1 / 3,62:1 | красный процент: `*-change_down` (`#ec2424`), `.EconomicCalendarTable-value_down` (`#dc2626`) | светлее, например `#ff5c5c` |
| `aria-label` на `span` без роли | `<span class="ImpactDots" aria-label="impact 3 of 3">` (главная — 5, календарь — 12, новости — 1) | добавить `role="img"` или заменить на визуально скрытый текст |
| Ссылка без текста | `.PinnedLead-link`, `.MainNewsItemNew-media` на `/en/news`; ссылка-картинка в статьях аналитики | `aria-label` с заголовком статьи или `alt` у картинки внутри |
| Кнопка без имени | `.Select-trigger` (role=combobox) на `/en/news` | `aria-label` (например «Sort by») |

**Готово, когда:**
- [ ] axe (расширение axe DevTools или Lighthouse → Accessibility) на `/en`, `/en/news`, `/en/tools/converter`, `/en/tools/economic-calendar`, `/en/quotes/crypto` не показывает нарушений `color-contrast`, `aria-prohibited-attr`, `link-name`, `button-name`.

---

## 11. LCP: рекламный фон Axi `P1` · 6–10 ч

**Проблема.** На всех замеренных страницах LCP 10,5–18,8 с (Lighthouse desktop), и LCP-элемент везде один: `<img class="ServedBanner-img" width="2600" height="1080">` с `pub-54bb9d755d4e4b89b542ea9663ac7722.r2.dev`. Вес уже нормальный (WebP 185 КБ), тормозит другое:
- **Load Delay 6,2–8,6 с.** Баннер вставляется скриптом после гидратации, и браузер узнаёт о картинке поздно.
- **`r2.dev` по HTTP/1.1.** Публичный домен R2 рассчитан на разработку, у него лимиты запросов и нет CDN-кэша.
- `alt` баннера — служебная строка «Axi · Сквозной — фон контента (skin) · 16 кат. dark» на всех локалях.

**Что сделать.**
1. Подключить к бакету R2 собственный домен (например `media.theunum.io`) через Cloudflare: HTTP/2/3 и кэш CDN.
2. Слот рекламного фона рендерить на сервере: `<img>` уже в SSR-HTML с `fetchpriority="high"` и `<link rel="preload" as="image" imagesrcset=...>` в `<head>`. Либо, наоборот, гарантированно не делать фон LCP-кандидатом: показывать его после основного контента, с `fetchpriority="low"`, когда первый экран уже отрисован.
3. Отдавать адаптивные размеры (`srcset`: 1280/1920/2600, на мобильных — свой креатив или без фона).
4. `<link rel="preconnect">` к домену медиа.
5. `alt=""` (декоративный фон) или осмысленный alt на языке страницы.

**Готово, когда:**
- [ ] Lighthouse (desktop) на `/en/coin/bnb`, `/en/tools/converter`, `/en/ratings/brokers/etoro`: LCP < 4 с;
- [ ] картинки баннера отдаются не с `*.r2.dev`, по HTTP/2 или HTTP/3.

---

## 12. Вес HTML ~1 МБ на страницу `P1` · 8–16 ч

**Проблема.** Медиана HTML — 1 070 КБ, максимум — 1 472 КБ. На `/en/coin/bnb` (1 044 КБ): **374 КБ — инлайновый `<style>`** (общий CSS сайта в каждой странице, не кэшируется) и **623 КБ — RSC-payload `self.__next_f`** с ~530 data-URI иконок. Это же даёт 2–11 с bootup JS и 300–440 КБ неиспользуемого JS (по Lighthouse).

**Что сделать.**
1. Выяснить, откуда инлайн-CSS (`experimental.inlineCss`, CSS-in-JS со server-extract или ручная вставка), и отдавать общий CSS внешним файлом `/_next/static/css/*.css` с долгим кэшем. Инлайнить только критический CSS первого экрана.
2. Иконки (флаги, логотипы монет) не передавать как data-URI через props серверных компонентов: вынести в SVG-спрайт или статические файлы и ссылаться по URL.
3. Проверить, какие данные сериализуются в RSC-payload (полные списки монет и валют, словари i18n целиком?) и передавать в клиентские компоненты только нужные поля.
4. Разобрать бандлы (`@next/bundle-analyzer`) и вынести тяжёлые виджеты (графики, TradingView) в `dynamic(() => import(...), { ssr: false })` с загрузкой по видимости.

**Готово, когда:**
- [ ] HTML `/en/coin/bnb` весит < 300 КБ (`curl -s https://theunum.io/en/coin/bnb | wc -c`);
- [ ] в HTML нет `<style>` больше 50 КБ.

---

## 13. Мелкие исправления и финальная проверка `P2` · 7–10 ч

- [ ] **Шрифт `cryptofont`.** `/fonts/cryptofont.css` ссылается на `url('fonts/cryptofont.ttf')`. Относительно файла это `/fonts/fonts/cryptofont.ttf`, ответ 404, причём файлов нет и по `/fonts/cryptofont.*`. Положить файлы шрифта и исправить пути на абсолютные (`/fonts/cryptofont.woff2`) или убрать шрифт, если иконки уже рисуются по-другому.
- [ ] **Alt у картинок.** На 271 из 473 проверенных страниц есть `<img>` без `alt`: криптопары (9 из 11), валюты (3 из 10), монеты (4 из 11), главная (7 из 19). Декоративным — `alt=""`, содержательным — описание на языке страницы.
- [ ] **Валютные страницы.** «Day range: —–—» пустой во всех парах и в meta description: заполнить или убрать из шаблона. Курс в title (`USD/EUR quotes — 0.888879`) меняется при каждом обходе, лучше убрать из title.
- [ ] **CLS на валютной странице.** 0,123 из-за блока `.CurrencyHubView-news` («Latest news»): зарезервировать высоту (`min-height` или скелетон).
- [ ] **Внешние ссылки.** Мёртвые сайты проектов на карточках монет (`tryapollo.ai`, `api0xclaude.love`, `justacompany.app`, `www.shieldos.xyz`) не выводить или проверять при импорте. Из ссылок в статьях аналитики убрать `?utm_source=chatgpt.com`.
- [ ] **Кэш sitemap.** Файлы `sitemap/*.xml` отдаются с `Cache-Control: no-store` и весят до 1,7 МБ каждый. Поставить `s-maxage=3600` (или генерировать раз в час).
- [ ] **Финальная проверка.** После выкатки всех подзадач перезапустить аудит (`npm run audit -- theunum.io` в репозитории аудита) и сравнить с [AUDIT.md](AUDIT.md).
