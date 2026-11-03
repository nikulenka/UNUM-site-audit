# Backlinks & Authority — theunum.io, 03.11.2026

Методика — claude-seo v2.5.0 (`seo-backlinks`).

## Итог

**Backlink Health Score: INSUFFICIENT DATA (0/7 факторов).** Ключей Moz, Bing Webmaster, Keywords Everywhere и DataForSEO нет (`backlinks_auth.py --check` → tier 0). Правило плагина запрещает ставить число, если данные есть только из Common Crawl. Валидатор `validate_backlink_report.py` — PASS.

| Раздел | Статус | Источник (уверенность) |
|---|---|---|
| Обзор профиля | Not Assessed | — |
| Анкоры | Not Assessed | — |
| Качество ссылающихся доменов | только ранг домена | Common Crawl (0,50) |
| Токсичные ссылки | Not Assessed | — |
| Топ страниц по ссылкам | Not Assessed | — |
| Динамика ссылок | Not Assessed | только DataForSEO |
| Исходящие партнёрские ссылки | проблема | разбор HTML (0,95) |

## Common Crawl (июль–сентябрь 2026, уверенность 0,50)

Релиз `cc-main-2026-jul-aug-sep` (обходы CC-MAIN-2026-30, -34, -39; опубликован 22.09.2026), доменный граф — 133,2 млн доменов.

| Метрика | Значение |
|---|---|
| Ранг по гармонической центральности | 32 748 426 (значение 1,06×10⁷) — примерно верхние 25% |
| Ранг PageRank | 29 506 504 (4,2×10⁻⁹) |
| Хостов в домене | 3 |

Домен в графе есть, но в длинном хвосте. Это присутствие и положение, а не число ссылающихся доменов и не их качество.

**Ограничение метода.** Скрипт плагина `commoncrawl_graph.py` вернул «Domain not found», потому что читает не больше 500 МиБ сжатого файла рангов (2,5 ГБ), а домен лежит дальше. Значение получено полным потоковым чтением того же файла:

```bash
curl -sS https://data.commoncrawl.org/projects/hyperlinkgraph/cc-main-2026-jul-aug-sep/domain/cc-main-2026-jul-aug-sep-domain-ranks.txt.gz | gzip -dc | awk -F'\t' '$5=="io.theunum"'
```

Ложный кэш плагина (`~/.cache/claude-seo/commoncrawl/theunum.io-cc-main-2026-jul-aug-sep-combined.json`) удалён, чтобы не попасть в следующие прогоны.

## Проверка известных ссылок

Проверены только собственные профили — это не редакционные обратные ссылки, а связка сущности:

- YouTube @theunum.io_ENG: в JSON-LD канала `sameAs: ["https://theunum.io/"]`;
- YouTube @unum_io: ссылка `theunum.io/?utm_source=youtube`;
- t.me/unumeng: в описании «website: theunum.io»;
- t.me/unum_news: на странице есть `theunum.io/ru`.

`verify_backlinks.py` пометил три из них как `link_removed`. Это ложноотрицательный результат: ссылки лежат в данных страницы (JSON-LD YouTube, описание Telegram), а не в статичном `<a href>`. В отчёте они переведены в `unverifiable_js`, как требует чек-лист плагина.

Сторонних страниц со ссылкой на theunum.io найти не удалось: WebSearch 03.11.2026, en- и ru-Wikipedia `exturlusage` — 0. Поисковая выдача ссылочный профиль не заменяет.

## Находки

### Medium

**1. Партнёрские кнопки «Trade on Axi» и «Open account» без `rel="sponsored"`.**
- Что: на `/en/quotes/crypto` 11 кнопок «Trade on Axi» → `https://go.theunum.io/tpgltbyy` → 302 → `www.axi-solaris.com/eu/live-account?…&affid=44272`, у них только `rel="noopener noreferrer"`. «Open account» на `/en` (`go.theunum.io/nskz9fgr`, тот же партнёрский URL) — тоже без sponsored. Рекламный баннер на тот же адрес помечен `sponsored` на всех 7 проверенных страницах, то есть разметка непоследовательна. Сайт сам пишет: «"Trade on Axi" buttons are affiliate links». У `go.theunum.io` нет robots.txt (404) и нет X-Robots-Tag.
- Как воспроизвести: `curl -s -H 'Accept-Language: en' https://theunum.io/en/quotes/crypto | grep -o '<a[^>]*go.theunum.io[^>]*>' | sort | uniq -c`.
- Почему важно: политика Google о ссылочном спаме считает оплачиваемые ссылки, передающие вес, нарушением: «It's not a violation of our policies to have such links as long as they are qualified with a rel="nofollow" or rel="sponsored" attribute» (developers.google.com/search/docs/essentials/spam-policies, проверено 03.11.2026).
- Что сделать: `rel="sponsored"` (можно вместе с `nofollow`) на всех ссылках на `go.theunum.io` — как у баннера. Проверить и другие шаблоны с партнёрскими кнопками: брокеры, биржи, все локали.
- Оценка: около 1 ч.

### Info

**2. Ссылочный профиль не оценён: нет источников данных.**
- Что сделать: бесплатно и из первых рук — отчёт «Ссылки» в Google Search Console и входящие ссылки в Bing Webmaster Tools (подтвердить сайт). Для формата плагина — бесплатный ключ Moz API (tier 1) или DataForSEO.

**3. По Common Crawl домен в длинном хвосте; скрипт плагина ошибочно сообщает «не найден».**
- Использовать как фоновый ориентир между релизами, а не как KPI.

## Возможности для ссылок

Без данных о профиле и конкурентах список доноров не составить. Исходя из того, что уже есть: аналитика с первоисточниками и собственные данные (котировки, календарь) — то, на что ссылаются другие медиа. Ссылки не покупать.

## Что не проверено

- Число ссылающихся доменов, анкоры, follow/nofollow, токсичные ссылки и disavow, динамика, география, топ страниц, 404-страницы с входящими ссылками, сравнение с конкурентами.
- Common Crawl CDX: сервер отвечал 504.
- Reddit, X, LinkedIn.
- Партнёрские ссылки вне проверенных страниц (`/en`, `/en/quotes/crypto`, `/en/ratings/brokers/etoro`, `/en/coin/bitcoin`, календарь, 2 статьи).
