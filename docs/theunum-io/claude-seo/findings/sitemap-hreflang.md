# Sitemap, hreflang и programmatic SEO — theunum.io

Методика claude-seo v2.5.0 (seo-sitemap, seo-hreflang, seo-programmatic, quality-gates). Дата проверки: 03.11.2026, ≈19:00–19:50 UTC. Все выводы подтверждены живыми запросами (≈4 300 GET, не более 3 параллельных, `Accept-Language: en`, если не оговорено); данные прежнего обхода (`extra/sitemap-sweep-*.json`, `extra/seo-live-sample.json`, `seo.json`) использованы как сырьё и перепроверены выборками. Рабочие файлы: `/private/tmp/claude-501/-Users-vitalyn-MyDocuments-00-My-Projects-UNUM-site-audit/f400758e-7613-4e33-a79c-ea2e77d2b47a/scratchpad/ext/work-sitemap/`.

## Оценка: 41/100

Обоснование: sitemap как формат исправен (валидный XML, лимиты, https), но отдаваемая карта — двухмесячный статический снимок: 16,3 % URL мертвы, покрыто 18,4 % живых адресов и 0 из трёх новых локалей (≈35/100). Мультиязычность работает на ядре (аналитика, новости, валютные пары, сырьё, топ-монеты с полным взаимным hreflang, корректные lang/dir), но три новые локали zh/ko/de не готовы (title «UNUM», нет hreflang, 500 на de-юридических страницах), у пар/брокеров/бирж кластеры неполны, а юридические страницы в 5 локалях не переведены (≈45/100). Программные страницы (монеты, акции, валюты, пары) на 60–80 % состоят из шаблонного текста с description из одного слова, но несут реальные данные по сущности, а редакционный контент (новости, аналитика, темы) уникален на 83–99 % (≈45/100). Взвешенно: 0,35 × 35 + 0,40 × 45 + 0,25 × 45 ≈ 41. Critical-находок нет: ничто не блокирует индексацию целиком и нет доказанных санкций; ближе всего к порогу P1 (формально триггерит HARD STOP плагина по уникальности).

Находок: 24 — High: 9, Medium: 9, Low: 4, Info: 2.

## Что работает

- Все 102 существующих файла sitemap (21 в индексе + 81 вне индекса) — валидный XML без DOCTYPE, корректные W3C-даты lastmod (0 невалидных, 0 будущих), только https://theunum.io, без пробелов/кириллицы в URL, без слэша на конце; лимиты соблюдены с большим запасом (макс. 4 625 URL и 1,08 МБ в файле при лимите 50 000 URL / 50 МБ). Индекс валиден (21 вложенный файл, разбор sitemap_discovery.py: kind=sitemapindex, valid=true).
- robots.txt объявляет `Sitemap: https://theunum.io/sitemap.xml`, разрешает `/*.xml$`; сам sitemap отдаётся с `Cache-Control: public, max-age=3600` (не no-store, как в октябре).
- Живой генератор sitemap (Express, 81 файл) отдаёт чистые данные: из 2 101 URL, проверенных ранее, 2 096 — 200 (99,8 %); в моей выборке 245 URL (генератор) — 243 × 200, 2 × 308 (категории аналитики), без мягких 404.
- hreflang: коды валидны (en, ru, es, kk, ar, zh, ko, de + x-default, ISO 639-1, регионов нет — ошибок типа en-uk/eng нет); самоссылка есть на 100 % страниц, у которых hreflang вообще есть (проверено 2 303 страницы и 15 шаблонов × 8 локалей, 0 исключений); x-default всегда совпадает с одной из языковых альтернатив; протокол и хост единые.
- `<html lang>` и `dir` корректны во всех 8 локалях на всех проверенных шаблонах (ar → dir=rtl, остальные ltr); canonical самоссылочный на всех 200-страницах выборки, кроме единичных (/es/commodity/silver без canonical).
- Контентные шаблоны news/analysis/topic: hreflang взаимный на 100 % (analysis 2 486 связей, news 4 633 связи, 0 несвязанных), слаги переведены по локалям, язык тела страницы совпадает с локалью (определитель языка: analysis 360/360, news 120/120, currency 160/160, exchange 128/128), уникальность текста 83–99 % (analysis 93–97 %, topic 93–99 %, news 83–88 %), 2 100–3 300 слов в статье аналитики (медиана).
- Валютные пары /currency/{a}-{b}: hreflang полный (8 языков) на 160/160 страниц выборки, взаимный, title/description/H1 переведены на все 8 локалей, FAQPage-разметка есть. Сырьевые страницы (commodity): полный hreflang на 92 из 97 (95 %).
- metadata_template.py (плагин) на 1 471 паре title/description: templated_count=0, site_risk=low — шаблона «title + стоковый CTA» нет; дублей title внутри шаблонов нет.

## Сводная таблица находок

| ID | Severity | Область | Находка |
|----|----------|---------|---------|
| S1 | High | Sitemap | sitemap.xml и 20 вложенных файлов — статический снимок конца августа из nginx, он перекрывает живой генератор |
| S2 | High | Sitemap | 16,3 % URL в индексе sitemap не работают (845 × 404, 81 × «мягкий 404», 70 × 308) и ещё 5 страниц noindex |
| S3 | High | Sitemap | Индекс покрывает 18,4 % живых URL и ни одного URL локалей zh/ko/de; 81 существующий файл не упомянут |
| S4 | Medium | Sitemap | Индексный маршрут живого генератора отдаёт 500 DATABASE_ERROR; часть файлов генератора 404 при живых страницах |
| S5 | Medium | Sitemap | lastmod не отражает реальные изменения: батч-даты, «сегодня» и статичные значения |
| S6 | Medium | Sitemap | Живой генератор тоже кладёт в sitemap noindex-, редирект- и дублирующиеся URL |
| S7 | Low | Sitemap | Неизвестные пути возвращают 200 вместо 404 (корневые .xml, /news/read/*, /analysis/read/*, /quote/*) |
| S8 | Low | Sitemap | Длинные URL: 32,8 % адресов длиннее 100 символов |
| S9 | Info | Sitemap | priority и changefreq присутствуют во всех файлах |
| H1 | High | Hreflang / i18n | zh/ko/de: у статических страниц title «UNUM», нет description и нет hreflang, а en/ru/es/kk/ar ссылаются на них без обратной связи |
| H2 | High | Hreflang / i18n | /de/ юридические страницы и «О нас» возвращают HTTP 500 |
| H3 | High | Hreflang / i18n | hreflang-цели с телом «404 Page not found» и HTTP 200 (index, follow, canonical на себя) |
| H4 | High | Hreflang / i18n | Юридические страницы и «О нас» в es/kk/ar/zh/ko — английский текст под lang=xx; для es/kk/ar в hreflang как «альтернативы» |
| H5 | High | Hreflang / i18n | Постоянные дыры в hreflang-кластерах: крипто-пары, брокеры, en-версии бирж и тем |
| H6 | Medium | Hreflang / i18n | Наборы hreflang у монет и акций рассинхронизированы между локалями и меняются между запросами |
| H7 | Medium | Hreflang / i18n | Непереведённые title/description и тексты на локалях es/kk/ar/zh/ko/de |
| H8 | Medium | Hreflang / i18n | Признаки неотредактированного машинного перевода в метаданных сырьевых страниц |
| H9 | Medium | Hreflang / i18n | de: страницы монет, акций и пар в разы тоньше, чем в других локалях |
| H10 | Low | Hreflang / i18n | x-default ведёт на /ru; корень / редиректит по Accept-Language постоянным кодом 308 |
| H11 | Low | Hreflang / i18n | JSON-LD без inLanguage; у брокеров url ведёт на несуществующий адрес |
| H12 | Info | Hreflang / i18n | Код zh без указания письменности |
| P1 | High | Programmatic SEO | Карточки монет, акций, валют и пар: 60–80 % текста — шаблон «mad-libs», уникальных 13–33 % |
| P2 | Medium | Programmatic SEO | Метаданные программных страниц: description = только название/тикер; сломанный шаблон description у валютных пар |
| P3 | Medium | Programmatic SEO | Неравномерная глубина: заглушки среди «толстых» страниц |

## Sitemap

### S1 [High] sitemap.xml и 20 вложенных файлов — статический снимок конца августа из nginx, он перекрывает живой генератор

**Что и почему важно:** `/sitemap.xml` и все 21 файл, на которые он ссылается (`/sitemap/sitemap-{en,ru,es,kk,ar}-{static,news,topics,currencies,brokers,entities}-1.xml`), отдаёт nginx как файл с диска: заголовки `Accept-Ranges: bytes`, `Last-Modified: Mon, 02 Nov 2026 12:44:35 GMT` (одинаково у всех, тот же момент и у robots.txt), нет `x-powered-by`. Внутри `<lastmod>` 26–28 августа, а index-файл ссылается на даты 2026-08-26..28. Остальные 81 файл отдаёт Express-генератор (`x-powered-by: Express`, `x-app-version: 0.0.442`, без Accept-Ranges). Express регистронезависим, поэтому заглавное `Sitemap-…` минует nginx-файл и показывает, что выдаёт генератор на самом деле: в 19 достижимых перекрытых файлах генератор отдаёт 17 143 URL против 6 122 в статике (например en-news: 4 602 против 2 152, ru-news 4 625 против 2 131, ar-news 2 338 против 106). Файл `entities` (7 URL монет в en/ru) в генераторе вообще не существует (404) — статика взята у более старой версии генератора. Поисковики видят двухмесячной давности карту сайта.

**Рекомендация:** Убрать статические `sitemap.xml` и `sitemap/*.xml` с сервера (nginx root или `public/` Next.js; проверить, что `next-sitemap`/postbuild не пишет их снова при деплое), оставить маршрут Express. Заодно закрыть возможность обхода по регистру (`/sitemap/Sitemap-…`) — иначе у поисковиков будут два разных ответа на один ресурс. После исправления: убедиться, что ответ индекса содержит все файлы всех 8 локалей, и переотправить sitemap в GSC / Bing Webmaster / Яндекс.Вебмастер. См. S4 — сначала проверить, что индексный маршрут генератора работает.

**Доказательство / воспроизведение:**

```
Воспроизведение (все GET без побочных эффектов):
`curl -sI https://theunum.io/sitemap/sitemap-en-news-1.xml | grep -iE 'last-modified|accept-ranges|x-powered'` → Accept-Ranges+Last-Modified, нет x-powered-by (nginx-файл)
`curl -sI https://theunum.io/sitemap/sitemap-en-coins-1.xml | grep -iE 'last-modified|accept-ranges|x-powered'` → `x-powered-by: Express` (генератор)
`for f in Sitemap-en-news-1.xml sitemap-en-news-1.xml; do curl -s https://theunum.io/sitemap/$f | grep -o '<loc>' | wc -l; done` → 4602 и 2152
Сравнение по 19 файлам: генератор 17 143 URL / статика 6 122 URL (файлы en/ru-entities у генератора 404). Данные: work-sitemap/gen/*, files/*, hdr/*.
```

### S2 [High] 16,3 % URL в индексе sitemap не работают (845 × 404, 81 × «мягкий 404», 70 × 308) и ещё 5 страниц noindex

**Что и почему важно:** Из 6 126 уникальных URL индекса (6 136 записей, 10 дублей) работают и индексируемы 5 125 (83,7 %). Нерабочие 996 (16,3 %): 845 × 404 (из них 810 — страницы одиночных валют `/{loc}/currency/{код}` во всех 5 локалях индекса: 162 × 5, остальные 35 — `tools/events-calendar`, `tools/stocks-calendar`, `/companies`, `/brokers`, `/brokers/type/*`, часть `news/topic/*`, `/contacts`), 81 × «мягкий 404» (HTTP 200, в теле «404 Page not found», `noindex, follow`: news/read en 28, kk 29, es 23, ar 1; 73 из них со slug-хвостом `-2`), 70 × 308 (темы новостей с транслит-slug `/news/topic/mayning` → `/mining`, 57 в ru, 12 в en, 1 в static). Плюс 5 × `/{loc}/blog` — 200, но `noindex, nofollow`. Счёт по плагину: Non-200 и Noindexed — High, Redirected — Medium.

**Рекомендация:** Включать в sitemap только URL, которые отвечают 200, индексируемы (`index`), самоканоничны и не редиректят. Добавить в деплой проверку: прогон по sitemap, падение сборки при любом не-200/noindex/3xx. Убрать из карты страницы одиночных валют (404), календари, `/blog`, устаревшие транслит-темы (давать конечные адреса `/news/topic/mining`).

**Доказательство / воспроизведение:**

```
Полный пересчёт по `reports/theunum-io/extra/sitemap-sweep-indexed.json` (6 136 записей, 6 126 уникальных): status 200=5 211 (в т. ч. 81 soft404), 404=845, 308=70. Живая перепроверка выборки 59 URL (stratified: 8 currency-404, 8 прочих 404, 10 soft404, 8 × 308, 5 noindex, 20 «ок») — совпадение 59/59.
Примеры: `curl -s -o /dev/null -w '%{http_code}
' https://theunum.io/en/currency/dzd` → 404; `curl -s https://theunum.io/en/news/read/japan-develops-blueprint-blockchain-settlement-system-stocks-by-early-2027 | grep -c 'NotFound'` → >0 при HTTP 200 и `<meta name="robots" content="noindex, follow">`; `curl -sI https://theunum.io/ru/news/topic/mayning` → 308 /ru/news/topic/mining.
```

### S3 [High] Индекс покрывает 18,4 % живых URL и ни одного URL локалей zh/ko/de; 81 существующий файл не упомянут

**Что и почему важно:** Всего существует 102 файла sitemap из 112 проверенных сочетаний «8 локалей × 14 типов» (static, news, topics, analysis, analysis_categories, brokers, coins, crypto_pairs, currencies, indices, stocks, commodities, exchanges, entities). В индексе 21 файл (en 6, ru 6, es/kk/ar по 3, zh/ko/de — 0). Объединение URL всех файлов, включая живую версию 19 перекрытых, — 26 797 уникальных URL (ru 5 494, en 5 348, kk 3 194, ar 3 153, es 3 144, ko 2 559, zh 2 312, de 1 593). Индекс содержит из них 4 921 (18,4 %); 1 205 URL индекса вообще отсутствуют в выдаче генератора (устаревшие). В индексе нет ни одной монеты (кроме 7 в entities), крипто-пары, акции, индексы, сырьё, аналитики, бирж (162 × 8 локалей), а локали zh/ko/de (6 464 URL, 24,1 % живых) целиком вне карты. Сами страницы zh/ko/de существуют и открываются.

**Рекомендация:** После снятия статики (S1) собрать индекс из всех файлов всех 8 локалей и типов (≈102 файла) и убедиться, что в нём нет пустых/404-файлов (de: coins, crypto_pairs, indices, stocks; entities — решить, нужны ли вообще, см. S4). Для zh/ko/de также срочно закрыть H1 (title/hreflang), иначе карта приведёт поисковик на страницы с title «UNUM».

**Доказательство / воспроизведение:**

```
Расчёт: `work-sitemap/files_analysis.json` (102 файла: status, заголовки, число URL, lastmod) и `genurls.json` (живые версии 19 файлов через заглавное `Sitemap-…`). Матрица «тип × локаль»: 404 — de×{coins,crypto_pairs,indices,stocks,entities} и {ar,es,kk,ko,zh}×entities. Проверка: `curl -s https://theunum.io/sitemap.xml | grep -c '<loc>'` → 21; `curl -s https://theunum.io/sitemap/sitemap-de-news-1.xml | grep -c '<loc>'` → 1080 (файл существует, в индексе его нет).
```

### S4 [Medium] Индексный маршрут живого генератора отдаёт 500 DATABASE_ERROR; часть файлов генератора 404 при живых страницах

**Что и почему важно:** Единственный путь к Express-версии индекса, который удалось найти (`/Sitemap.xml` с заглавной S, тот же приём, что в S1), три раза подряд вернул `500 {"statusCode":500,"error":"DATABASE_ERROR"}` с `Cache-Control: public, max-age=3600` (то есть ошибка ещё и кэшируется). Это не доказывает, что боевой индекс сломан — маршрут может быть другим, — но означает, что простое удаление статических файлов (S1) может открыть 500 вместо индекса. Кроме того, файлы `sitemap-de-{coins,crypto_pairs,indices,stocks}-1.xml` отвечают 404, хотя `/de/coin/*`, `/de/pairs/*` и `/de/stock/*` открываются (200, индексируемы, hreflang на них ссылается) — они не в карте.

**Рекомендация:** Перед удалением статики проверить на стейдже, что генератор индекса отрабатывает и не зависит от недоступной БД; кэшировать успешный индекс, а ответы 5xx — не кэшировать (`no-store`). Решить для de: либо файлы coins/crypto_pairs/indices/stocks, либо убрать эти страницы из ссылок.

**Доказательство / воспроизведение:**

```
`for i in 1 2 3; do curl -s -w ' %{http_code}
' https://theunum.io/Sitemap.xml; done` → 3 × `{"statusCode":500,"error":"DATABASE_ERROR","message":"Database error"} 500`. `curl -s -o /dev/null -w '%{http_code}
' https://theunum.io/sitemap/sitemap-de-coins-1.xml` → 404; `curl -s -o /dev/null -w '%{http_code}
' https://theunum.io/de/coin/bitcoin` → 200.
```

### S5 [Medium] lastmod не отражает реальные изменения: батч-даты, «сегодня» и статичные значения

**Что и почему важно:** Плагин требует, чтобы lastmod был проверяемо точным. Что наблюдается: (1) индекс — 26–28 августа; (2) статические файлы: 1 478 из 2 152 новостей en и ru-news имеют одну дату 2026-08-19, в *-currencies 103 из 162 — 2026-08-26; (3) в живом генераторе новости имеют lastmod 22–25 октября, тогда как JSON-LD `dateModified` статей — с июня по 15 октября (в выборке 10 новостей и 8 аналитических статей у 16 из 18 lastmod новее фактического изменения, у 2 совпадает по дате); (4) монеты en: все 231 = 2026-10-08, тогда как страница показывает «Data was updated at» 1–3 ноября; (5) биржи: все 162 × 8 локалей = 2026-11-03 (в день проверки, т. е. время генерации); крипто-пары все = 2026-10-10, индексы = 2026-10-08.

**Рекомендация:** Брать lastmod из реального `updated_at` сущности/контента (для новостей и аналитики — `dateModified`, для динамических карточек монет/бирж — дату значимого изменения описания/данных, а не время сборки), не писать «сегодня» и не обновлять батчем. Если честную дату получить нельзя — опускать `<lastmod>`: ложный lastmod хуже его отсутствия.

**Доказательство / воспроизведение:**

```
Проверка: сопоставил `<lastmod>` из `sitemap-en-news-1.xml` (живая версия) и `sitemap-en-analysis-1.xml` с `"dateModified"` из JSON-LD страницы. Пример: `/en/news/read/meta-launches-serial-production-of-its-own-ai-chip-iris` lastmod 2026-10-23, dateModified 2026-09-25; `/en/news/read/ibm-report-business-sees-quantum-advantage-in-solving-sp…` lastmod 2026-10-22, dateModified 2026-08-20. Монеты: `curl -s https://theunum.io/en/coin/aave | grep -o 'updated at [0-9T:.Z-]*'` → 2026-11-03, а lastmod = 2026-10-08. Распределение lastmod по файлам: work-sitemap/files_analysis.json (lastmod_top).
```

### S6 [Medium] Живой генератор тоже кладёт в sitemap noindex-, редирект- и дублирующиеся URL

**Что и почему важно:** В выдаче самого генератора (после снятия статики эти проблемы останутся): (1) 63 URL `/{loc}/quotes/{ТИКЕР}` (индексы: AKAIA, RTSI, IMOEX…, 9 × 7 локалей) — страница отдаёт 200 с `noindex, nofollow`, `<meta http-equiv="refresh" content="0;url=/en/quote/AKAIA.INDX">` и canonical на другой URL, дальше 308 на `…MOEX`: два перехода и противоречивые сигналы; (2) 5 × `/blog` — `noindex, nofollow`; (3) 7 из 79 URL категорий аналитики отвечают 308 на `/analysis` (`/{loc}/analysis/investitsii`, `/zh/analysis/investments`); (4) в *-static-1.xml по 2–4 дубля URL (`/tools/converter`, `/news`, `/ratings/exchanges`, `/ratings/brokers`); (5) в файлах тем 404 для 2 из 96 в выборке (`/ru/news/topic/crypto`, `/zh/news/topic/economy`) и 4 из 231 в de (`ai`, `regulation`, `stock-market`, `crypto`).

**Рекомендация:** Фильтровать вывод генератора по реальному ответу: в sitemap только индексируемые 200-URL с self-canonical; для индексов указывать конечный `/quote/{X}.MOEX`; убрать /blog, дубли, 308-категории и темы без страницы.

**Доказательство / воспроизведение:**

```
`curl -s -H 'Accept-Language: en' https://theunum.io/en/quotes/AKAIA | grep -oE 'noindex[^>]*>|http-equiv="refresh"[^>]*>|rel="canonical" href="[^"]*"'`; `curl -sI https://theunum.io/en/analysis/investitsii | grep -iE '^(HTTP|location)'` → 308 /en/analysis. Счёт: union 26 797 URL — 63 quotes/TICKER, 5 blog; из 79 analysis_categories 72 × 200 и 7 × 308 (выборка 79/79).
```

### S7 [Low] Неизвестные пути возвращают 200 вместо 404 (корневые .xml, /news/read/*, /analysis/read/*, /quote/*)

**Что и почему важно:** `/sitemap_index.xml`, `/sitemap-index.xml`, `/wp-sitemap.xml`, `/nonexistent-xyz.xml` отдают 200 `text/html` с главной (title «UNUM», canonical на самого себя) — `sitemap_discovery.py` из-за этого пишет «DOCTYPE is not allowed» для обычных кандидатов. Для `/{loc}/news/read/{любой}`, `/{loc}/analysis/read/{любой}` и `/{loc}/quote/{любой}` сервер отдаёт 200 со страницей 404 и `noindex` (остальные разделы честно отдают 404).

**Рекомендация:** Отдавать настоящий 404 для неизвестных путей и для несуществующих статей/тикеров (статус нужно выбрать до начала стриминга ответа).

**Доказательство / воспроизведение:**

```
`curl -s -o /dev/null -w '%{http_code} %{content_type}
' https://theunum.io/sitemap_index.xml` → 200 text/html; `curl -s -o /dev/null -w '%{http_code}
' https://theunum.io/en/news/read/zzz-nonexistent-article-test` → 200; для `/en/coin/zzz-nonexistent`, `/en/stock/zzzzz`, `/en/pairs/zzz-usd` → 404.
```

### S8 [Low] Длинные URL: 32,8 % адресов длиннее 100 символов

**Что и почему важно:** 8 788 из 26 797 URL длиннее 100 символов (8 493 — slug новостей, например `/en/news/read/cardano-developers-have-successfully-activated-the-van-rossem-hard-fork`). Рекомендация плагина для программных страниц — держать URL короче 100 символов.

**Рекомендация:** Ограничивать длину slug на этапе генерации (≈60–80 символов), старые не менять без редиректов.

**Доказательство / воспроизведение:**

```
Расчёт по `genurls.json` + `files_analysis.json`: `sum(len(u)>100)`.
```

### S9 [Info] priority и changefreq присутствуют во всех файлах

**Что и почему важно:** Во всех 102 файлах у каждого `<url>` есть `<priority>` (0.5–1.0) и `<changefreq>` (hourly/daily/weekly/monthly). Google игнорирует оба тега.

**Рекомендация:** Можно убрать; на ранжирование не влияет.

**Доказательство / воспроизведение:**

```
`curl -s https://theunum.io/sitemap/sitemap-en-coins-1.xml | grep -m3 -E 'priority|changefreq'`.
```

## Hreflang / i18n

### H1 [High] zh/ko/de: у статических страниц title «UNUM», нет description и нет hreflang, а en/ru/es/kk/ar ссылаются на них без обратной связи

**Что и почему важно:** На 59 из 59 проверенных страниц локалей zh, ko, de (главная, новости, конвертер, котировки индексов, рейтинги брокеров/бирж, графики, календари, О нас, реклама, вакансии, юридические страницы zh/ko, `/analysis`, `/ratings`) `<title>` в head — просто «UNUM», `meta description` отсутствует, hreflang отсутствует, метатега robots нет. При этом H1 и тело страницы переведены (например H1 «新闻», «뉴스», «Nachrichten»). Версии en/ru/es/kk/ar тех же страниц объявляют hreflang на zh/ko/de, а те не возвращают ссылку: на каждый такой шаблон приходится по 15 односторонних пар (5 локалей × 3). Поэтому Google игнорирует эти пары (правило return tags), а три новые локали входят в выдачу как страницы с одинаковым title «UNUM». Страниц-сущностей (монеты, валютные пары, аналитика, темы) это не касается — они в норме.

**Рекомендация:** Включить для zh/ko/de ту же генерацию metadata (title, description, canonical, robots, og:*, hreflang на все 8 локалей), что и для en/ru/es/kk/ar. Проверка готовности: ни одна страница локали не должна иметь title «UNUM» и пустой description. До исправления — не отправлять эти локали в sitemap.

**Доказательство / воспроизведение:**

```
`for l in zh ko de; do curl -s -H 'Accept-Language: en' https://theunum.io/$l/news | grep -oE '<title>[^<]*</title>|hrefLang="[a-z-]*"|name="description"' | sort | uniq -c; done` → только `<title>UNUM</title>`.
`curl -s https://theunum.io/en/news | grep -o 'hrefLang="zh" href="[^"]*"'` → есть, обратной нет. Две серии замеров с интервалом ≈1 ч (15 шаблонов × 8 локалей) дали одинаковый результат; список путей: work-sitemap/b4_res.json (57 URL), b1_res.json/b1b_res.json.
```

### H2 [High] /de/ юридические страницы и «О нас» возвращают HTTP 500

**Что и почему важно:** `/de/personal-data-policy`, `/de/cookie-policy`, `/de/public-offer`, `/de/privacy-policy`, `/de/terms-of-use`, `/de/disclaimer`, `/de/about` отвечают `500 Internal Server Error`: документ ≈950 байт, `<title>UNUM</title>`, `noindex`, `Cache-Control: no-store`. 7 из 7, воспроизводится в обоих проходах. Для финансового (YMYL) сайта юридические страницы и «О нас» — сигналы доверия; для всей локали de они недоступны. Ссылки на них есть в футере локали. (`/{de,zh,ko}/contacts` отвечает 404, как и `/en/contacts` — отдельный вопрос.)

**Рекомендация:** Починить рендер этих 7 страниц для de (вероятно, нет перевода/данных) и добавить в smoke-тест деплоя проверку «все футерные ссылки всех локалей отвечают 200».

**Доказательство / воспроизведение:**

```
`for p in about privacy-policy terms-of-use cookie-policy; do curl -s -o /dev/null -w "$p %{http_code}
" https://theunum.io/de/$p; done` → 500 для каждой; `curl -s -o /dev/null -w '%{http_code}
' https://theunum.io/en/about` → 200.
```

### H3 [High] hreflang-цели с телом «404 Page not found» и HTTP 200 (index, follow, canonical на себя)

**Что и почему важно:** У части статей аналитики и новостей версия на другом языке указана в hreflang, а её страница отдаёт 200 с шаблоном «404» (в `<main>` компонент `NotFound`, `<h1>404`, «Go to main page»), при этом в `<head>` — `robots: index, follow`, self-canonical, hreflang на все языки и корректные title/description статьи (в теле дополнительный `<title>UNUM</title>`). В выборке (360 аналитических страниц + 1 072 hreflang-цели) найдено 32 таких страницы; у de это 12 из 46 целей аналитики (26 %) и 8 из 65 новостей (12 %), у остальных локалей 1–3 страницы. На них ссылаются 138 корректных страниц (135 — на de-версию). Эти URL в sitemap не входят (0 из 32), но участвуют в кластерах hreflang. Поисковик получает «мягкую 404» внутри кластера и теряет связь между языковыми версиями статьи.

**Рекомендация:** Не включать в hreflang версии, у которых нет контента (проверять, что перевод/страница отдаётся, прежде чем добавлять `<link rel=alternate>`), а для отсутствующих статей отдавать настоящий 404 вместо 200+NotFound. Прогнать выгрузку всех hreflang-целей на 200+непустой контент как проверку деплоя.

**Доказательство / воспроизведение:**

```
`curl -s -H 'Accept-Language: en' https://theunum.io/en/analysis/read/why-bitcoin-rose-by-10percent-week-then-fell-again-2 | grep -o 'hrefLang="de" href="[^"]*"'` → `…/de/analysis/read/warum-bitcoin-einer-woche-um-10percent-stieg-und-dann-wieder-fiel`;
`curl -s -o /tmp/nf.html -w '%{http_code}
' <этот URL>; grep -c NotFound /tmp/nf.html` → 200 и 2. Список 32 URL: work-sitemap/d1_res.json + c1_res.json (поле nf).
```

### H4 [High] Юридические страницы и «О нас» в es/kk/ar/zh/ko — английский текст под lang=xx; для es/kk/ar в hreflang как «альтернативы»

**Что и почему важно:** Для 7 страниц (personal-data-policy, cookie-policy, public-offer, privacy-policy, terms-of-use, disclaimer, about) в локалях es, kk, ar, zh, ko тело страницы — английский оригинал: сходство с en 0,98–1,00 (SequenceMatcher по первым 1 500 символам), объём совпадает (privacy: 1 835 слов в en, es, ar). Переведены только H1/title в zh и ko. Тег `<html lang>` при этом es/kk/ar/zh/ko. В es, kk, ar эти страницы входят в hreflang-кластер с en как «альтернативы» с идентичным телом. Это 35 страниц (7 × 5). Правило плагина (machine-translation-qa): идентичные тела у hreflang-альтернатив — сигнал «тело не переведено, обёрнуто в шаблон», lang не соответствует языку тела — High. Масштаб небольшой (35 страниц), прямого признака санкций нет.

**Рекомендация:** Либо перевести юридические тексты (для юридически значимых — профессиональный перевод), либо временно убрать hreflang и пометить непереведённые версии `noindex` / редирект на английскую; выставлять `lang` по фактическому языку тела.

**Доказательство / воспроизведение:**

```
`for l in en es kk ar zh ko; do curl -s -H 'Accept-Language: en' https://theunum.io/$l/privacy-policy | grep -o 'Privacy Policy' | wc -l; done` (английский заголовок присутствует во всех). Сводка по 7 × 8: work-sitemap/e1_res.json.
```

### H5 [High] Постоянные дыры в hreflang-кластерах: крипто-пары, брокеры, en-версии бирж и тем

**Что и почему важно:** (а) Крипто-пары `/pairs/*`: hreflang нет ни на одной из 112 проверенных страниц (14 пар × 8 локалей), и в sitemap они лежат по 14 URL на локаль. (б) Брокеры `/ratings/brokers/{slug}`: у 78 из 112 страниц hreflang нет совсем (es, kk, ar, zh, ko, de), у en и ru — только en/ru/x-default; у 34 страниц набор неполон. (в) Биржи `/ratings/exchanges/{slug}`: en-версия вне кластера — на 16 из 16 en-страниц hreflang нет вообще (и robots-метатега нет, title без бренда: «Azbit»), а на 109 из 112 страниц остальных локалей набор из 7 языков без en; en-страница не получает и не отдаёт ссылок. (г) Темы новостей: у 2 из 12 en и 4 из 11 ru страниц hreflang нет (6 из 94). Для подборки 162 бирж × 8 локалей это 162 англоязычных страницы вне мультиязычного кластера. Плагин: отсутствие самоссылки — Critical в таблице плагина, но здесь страница не объявляет hreflang вовсе, поэтому классифицирую как High (сигнал языковых версий не работает).

**Рекомендация:** Единая функция генерации alternate для всех шаблонов: всегда 8 языков (или только реально существующие версии) + x-default, на каждой странице включая en. Для пар/брокеров/бирж/тем привести шаблон metadata к тому, что уже есть у монет, валютных пар и аналитики (title с брендом, robots, canonical, og:type, hreflang).

**Доказательство / воспроизведение:**

```
`curl -s -H 'Accept-Language: en' https://theunum.io/en/ratings/exchanges/azbit | grep -c 'hrefLang'` → 0; `curl -s -H 'Accept-Language: en' https://theunum.io/ru/ratings/exchanges/azbit | grep -o 'hrefLang="[a-z-]*"' | sort -u` → ru es kk ar zh ko de x-default (без en); `curl -s https://theunum.io/de/pairs/btc-usd | grep -c hrefLang` → 0. Сводка: work-sitemap/c5_res.json (повторный проход 736 страниц: pair 112/112, broker 78/112 без hreflang, exchange en 16/16, изменений между проходами 0).
```

### H6 [Medium] Наборы hreflang у монет и акций рассинхронизированы между локалями и меняются между запросами

**Что и почему важно:** У одной и той же сущности набор языков на странице зависит от локали страницы: пример `/coin/brickken` в первом проходе — en 2, ru 2, es 3, kk 4, ar 5, zh 6, ko 7, de 8 языков (монотонно по порядку запуска локалей); `/stock/mufg` и сейчас — 3, 3, 4, 5, 6, 7, 7, 8. Это даёт односторонние связи (de объявляет en, а en не объявляет de). По итогам второго прохода (736 страниц через ≈1 час): монеты — неполный набор на 41 из 128 страниц (32 %), 72 из 824 связей без возврата (9 %); акции — неполный набор на 114 из 160 (71 %), 262 из 858 связей без возврата (31 %). За час 30 страниц изменили набор в сторону полного (`/stock/rtx`: 3–8 → 9 у всех, `/coin/brickken`: 2–8 → 9 у всех), то есть состояние самовосстанавливается — картина соответствует устаревшим серверным кэш-снимкам страниц (гипотеза, не подтверждена), и де-факто окно несогласованности длится часами. Особенно страдает локаль de: она отсутствует в наборе у 49 из 128 страниц монет при первом проходе.

**Рекомендация:** Строить список alternate из единого справочника существующих версий сущности (не из состояния локального кэша), сбрасывать/ревалидировать кэш страниц сущности при добавлении языка; контролировать: для каждой сущности набор alternate на всех её языковых страницах идентичен.

**Доказательство / воспроизведение:**

```
`for l in en ru es kk ar zh ko de; do echo -n "$l "; curl -s -H 'Accept-Language: en' https://theunum.io/$l/stock/mufg | grep -o 'hrefLang="[a-z-]*"' | sort -u | wc -l; done` → 4 4 5 6 7 8 8 9 (включая x-default; значения плавают между замерами). Первичные данные: work-sitemap/c1_res.json (первый проход) и c5_res.json (второй).
```

### H7 [Medium] Непереведённые title/description и тексты на локалях es/kk/ar/zh/ko/de

**Что и почему важно:** (1) Страницы конвертера, списка новостей и котировок индексов в es, kk, ar: `<title>` («Currency converter | UNUM», «News | UNUM», «Index Quotes | UNUM») и `meta description` на английском — 9 из 9 страниц; H1 списка новостей в es/kk — «News», H1 индексов в es/kk/ar — «Index Quotes». (2) Монеты: description на zh/ko/de — копия английского текста (`Bitcoin is the first and largest cryptocurrency by market capitalization.`), на es/kk/ar — просто «Bitcoin». (3) Сырьё: у 8 из 12 сырьевых страниц выборки title и description совпадают с английскими на es, kk, ar, zh (на ko — 6 из 12): например «Wheat | UNUM», «Sugar No. 11 | UNUM». (4) Форматирование чисел: в description валютной пары ru/es/kk/de используется десятичная точка (`0.746802`), хотя видимый текст тех же страниц (ru/es/de) выводит запятую (`0,746802`) — расхождение локального формата (мелочь).

**Рекомендация:** Довести локализацию metadata до уровня тела страницы: переводить title/description статических шаблонов и описаний сущностей (или брать шаблон на языке страницы), не копировать en-текст в zh/ko/de; на непереведённых версиях не показывать hreflang.

**Доказательство / воспроизведение:**

```
`for l in en es kk ar; do curl -s -H 'Accept-Language: en' https://theunum.io/$l/tools/converter | grep -oE '<title>[^<]*</title>|name="description" content="[^"]*"' | head -2; done`; `curl -s https://theunum.io/zh/coin/bitcoin | grep -o 'name="description" content="[^"]*"'` → английский текст. Таблица en vs локаль по title/description: расчёт в work-sitemap/b5.py и c1_res.json.
```

### H8 [Medium] Признаки неотредактированного машинного перевода в метаданных сырьевых страниц

**Что и почему важно:** В title/description страницы меди «Quotes» (котировки) переведено как «цитаты»: de «Kupfer - Preis, **Zitate** und Kostenfaktoren», kk «Мыс - Баға, **Дәйексөздер** және Баға Факторлары», ar «النحاس - السعر، **الاقتباسات** وعوامل التكلفة» (дословно «цитаты»). Ожидаются «Kurse/Notierungen», «Баға ұсыныстары/котировкалар», «الأسعار». Тело страниц при этом корректно написано; единичная лексическая ошибка в сквозных шаблонах title на 3 локалях. Политика Google относит непересмотренные автоматические переводы к scaled content abuse; здесь доказана только ошибка перевода, а не отсутствие вычитки.

**Рекомендация:** Вычитать шаблонные фразы носителями языка (де, kk, ar в первую очередь); завести глоссарий терминов (quotes/котировки, price chart, market cap).

**Доказательство / воспроизведение:**

```
`for l in de kk ar; do curl -s -H 'Accept-Language: en' https://theunum.io/$l/commodity/copper | grep -o '<title>[^<]*</title>' | head -1; done`.
```

### H9 [Medium] de: страницы монет, акций и пар в разы тоньше, чем в других локалях

**Что и почему важно:** Медиана объёма по выборке: монеты en 712 слов / de 120 (14 из 16 страниц de < 300 слов, 6 из 16 < 100), акции en 552 / de 66 (19 из 20 < 300, 14 из 20 < 100), крипто-пары (без числа) en 112 / de 63; ожидаемое соотношение de/en по плагину 1,25–1,35×, фактически ≈0,17× (монеты) и ≈0,12× (акции). Страницы де отдают 200, индексируемы (`noindex` нет), self-canonical, и на них ссылаются hreflang-наборы других локалей, но в sitemap их нет. У de-пар нет meta description (14 из 14) и title голый «BTC/USD». В теле — только числа и подписи («Marktdaten, Vor. Schluss…»), без описательных блоков, которые есть у en/ru. Правило content-parity плагина: отсутствие страницы — High, расхождение объёма — Low; здесь страница есть, но почти пустая, поэтому Medium.

**Рекомендация:** Либо донаполнить de-страницы (описания, блоки «О монете/компании», FAQ) до уровня остальных локалей, либо до готовности поставить `noindex` и не давать hreflang на de для этих шаблонов.

**Доказательство / воспроизведение:**

```
`for l in en de; do echo -n "$l "; curl -s -H 'Accept-Language: en' https://theunum.io/$l/stock/rsi | sed 's/<script.*<\/script>//g' | wc -c; done`; сводная таблица слов — work-sitemap/c1_res.json (поле text).
```

### H10 [Low] x-default ведёт на /ru; корень / редиректит по Accept-Language постоянным кодом 308

**Что и почему важно:** Во всех шаблонах x-default указывает на русскую версию (1 212 из 1 253 страниц с hreflang в выборке, 96,7 %); если русской версии в наборе нет, подставляется другая (es 32, en 3, zh 3, ar 1, kk 1) — x-default плавает между сущностями. `/` отвечает 308 на `/ru` (без Accept-Language), `/en`, `/de`, `/zh`, `/ko`, `/es`, `/ar`, `/kk` по заголовку, остальные языки — на `/ru`; в ответе нет `Vary: Accept-Language`. Согласованно с редиректом корня, но противоречит решению «по умолчанию en», записанному в AUDIT.md (владелец решает, считать ли это дефектом). Постоянный 308 для динамического выбора локали кэшируется клиентами; рекомендуется 307.

**Рекомендация:** Зафиксировать язык по умолчанию: либо x-default и корень → /en, либо оставить /ru осознанно. Для динамической локали корня использовать 307 + `Vary: Accept-Language`; в наборе x-default всегда одного URL-шаблона.

**Доказательство / воспроизведение:**

```
`curl -sI https://theunum.io/ | grep -iE '^(HTTP|location)'` → 308 /ru; `curl -sI -H 'Accept-Language: de' https://theunum.io/ | grep -iE '^(HTTP|location)'` → 308 /de; `curl -s https://theunum.io/ru/coin/bitcoin | grep -o 'hrefLang="x-default" href="[^"]*"'`.
```

### H11 [Low] JSON-LD без inLanguage; у брокеров url ведёт на несуществующий адрес

**Что и почему важно:** В 40 блоках JSON-LD выборки (coin, analysis-cat, currency-pair, broker, exchange × en/ru/de/ar) нет поля `inLanguage` (плагин: Medium для мультиязычных аудитов). У брокеров `FinancialService.url` = `https://theunum.io/en/brokers/etoro` — этот адрес отвечает 404, настоящий — `/en/ratings/brokers/etoro`. У бирж en-версия вообще без Organization/BreadcrumbList.

**Рекомендация:** Добавить `inLanguage` к WebPage/WebSite/Article; исправить `url` брокера.

**Доказательство / воспроизведение:**

```
`curl -s https://theunum.io/en/ratings/brokers/etoro | grep -o '"url":"[^"]*brokers/etoro"'`; `curl -s -o /dev/null -w '%{http_code}
' https://theunum.io/en/brokers/etoro` → 404.
```

### H12 [Info] Код zh без указания письменности

**Что и почему важно:** Все zh-страницы — упрощённый китайский, hreflang использует `zh`. Это допустимо; `zh-Hans` однозначнее и нужен, если появится традиционный вариант (`zh-Hant`).

**Рекомендация:** При желании перейти на `zh-Hans` (и обновить html lang согласованно).

**Доказательство / воспроизведение:**

```
`curl -s https://theunum.io/zh/coin/bitcoin | grep -o '<html[^>]*>'`.
```

## Programmatic SEO

### P1 [High] Карточки монет, акций, валют и пар: 60–80 % текста — шаблон «mad-libs», уникальных 13–33 %

**Что и почему важно:** Масштаб (живой генератор, уникальные URL): монеты 1 617 (231 × 7 локалей в sitemap, плюс 231 de вне карты), биржи 1 301, акции 140 (+20 de), валютные пары 320 (40 × 8) и 810 мёртвых одиночных валют в статике, крипто-пары 98 (+14 de), сырьё 97, всего программных страниц — тысячи, при этом новости 20 616 и аналитика 360 — редакционные. Измерение (5-словные шинглы, числа нормализованы, выборка 11–20 страниц на шаблон и локаль; uniq = доля шинглов, не встречающихся на других страницах набора; boiler = доля шинглов, встречающихся на ≥50 % страниц): монеты uniq 26–33 %, boiler 62–69 %; акции 18–24 % / 72–78 %; валютные пары 13–20 % / 68–81 %; крипто-пары 26–32 % / 59–68 %; брокеры 40–47 % (en/ru 57 %). По порогам плагина: <40 % unique — тонкий контент, >60 % шаблона — риск, 500+ страниц без обоснования — HARD STOP. Формально затронуты монеты, акции, валюты и пары; эти страницы несут уникальные числовые данные и список новостей сущности, что плагин относит к «безопасным в масштабе» типам (data-driven), поэтому я ставлю High, а не Critical, но допускаю, что на шкале плагина это максимум. Пример шаблона на карточке монеты: «X (SYM) is a market page for this crypto asset, combining a quote, price performance, and chart in one place… The price of a crypto asset is shaped by supply and demand… Digital assets can also react to…; stocks to company results, dividends…; indices to their constituents…» — один и тот же текст для всех монет, с упоминанием акций и индексов на странице крипты.

**Рекомендация:** Дать каждой сущности собственную долю текста ≥30–40 %: описание проекта/компании (из реального источника), динамические факты и выводы по данным (диапазон, волатильность, ключевые события), отличные блоки FAQ; убрать общие абзацы про «акции/индексы» из крипто-шаблона. Выкатывать порциями 50–100 страниц с мониторингом индексации; выборочная вычитка 5–10 %. До готовности — `noindex` для сущностей с пустыми описаниями.

**Доказательство / воспроизведение:**

```
`curl -s -H 'Accept-Language: en' https://theunum.io/en/coin/kaspa | sed 's/<[^>]*>/ /g' | grep -o 'is a market page for this crypto asset[^.]*\.'` и то же для `/en/coin/avalanche-2` (текст идентичен, меняется имя и числа). Метод и таблицы: work-sitemap/c3.py (результат c3_rows.json); сырой текст страниц: c1_res.json.
```

### P2 [Medium] Метаданные программных страниц: description = только название/тикер; сломанный шаблон description у валютных пар

**Что и почему важно:** meta description длиной ≤25 символов (имя или тикер) на 15 из 16 монет в каждой из 8 локалей (120 из 128), на 19 из 20 акций (152 из 160; title = «RTX | UNUM» и description «RTX» одинаковы во всех 8 локалях), на 85 из 112 страниц бирж не-en локалей («Azbit»), на 10 из 12 тем en и 14 из 14 брокеров en. У en-страниц бирж title вообще без бренда («Azbit»). У валютных пар шаблон description сломан во всех локалях, кроме de: «Live USD/GBP (…) exchange rate: 0.745469.0.745469–0.751047. Quotes, performance…» — после курса склеены две точки и число, нет подписи «Day range» (de: «…: 0.746802. Tagesbereich: 0.746802–0.751047.»). metadata_template.py риска шаблона «title+CTA» не нашёл (site_risk=low), но description из одного слова — отдельная проблема неуникальных сниппетов и упущенного CTR.

**Рекомендация:** Заполнять description по данным (для монеты: имя, тикер, цена, капитализация, ранг и 1 предложение; для акции — компания, биржа, сектор), 120–160 символов; починить шаблон пары (подпись и разделитель).

**Доказательство / воспроизведение:**

```
`for u in en/coin/kaspa en/stock/rtx ru/ratings/exchanges/azbit en/currency/usd-gbp; do curl -s -H 'Accept-Language: en' https://theunum.io/$u | grep -o 'name="description" content="[^"]*"'; done`.
```

### P3 [Medium] Неравномерная глубина: заглушки среди «толстых» страниц

**Что и почему важно:** Сырьё: у 4 из 13 страниц (например wheat, sugar, coffee) ≈100–160 слов, H1 — тикер фьючерса («ZW», «SB», «KC»), title/description на английском в других локалях, тогда как у меди ≈4 000 слов. Биржи: 12 из 16 страниц < 300 слов, 3 из 16 < 100. Крипто-пары: ≈60–120 слов на всех языках (de ≈60). Темы новостей: < 100 слов у 4 из 12 страниц ar, 4 из 11 zh, 4 из 12 ko. Плагин: <300 слов — флаг на ревью.

**Рекомендация:** Определить минимальный набор блоков для типов страниц и не публиковать/не индексировать сущности, у которых они пусты; показывать название товара/биржи в H1 вместо тикера.

**Доказательство / воспроизведение:**

```
`curl -s -H 'Accept-Language: en' https://theunum.io/en/commodity/wheat | sed 's/<[^>]*>/ /g' | wc -w` против `…/commodity/copper`; полные таблицы — work-sitemap/c1_res.json (поле text).
```

## Матрица sitemap-файлов (число URL; * — файл есть в индексе; 404 — файла нет)

| тип \ локаль | en | ru | es | kk | ar | zh | ko | de |
|---|---|---|---|---|---|---|---|---|
| static | 35* | 35* | 33* | 33* | 33* | 5 | 5 | 5 |
| news | 2152* | 2131* | 105* | 176* | 106* | 1506 | 1775 | 1080 |
| topics | 207* | 218* | 206 | 199 | 217 | 236 | 213 | 231 |
| analysis | 47 | 47 | 46 | 47 | 46 | 46 | 47 | 34 |
| analysis_categories | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 9 |
| brokers | 24* | 24* | 21 | 21 | 21 | 21 | 21 | 21 |
| coins | 231 | 231 | 231 | 231 | 231 | 231 | 231 | 404 |
| crypto_pairs | 14 | 14 | 14 | 14 | 14 | 14 | 14 | 404 |
| currencies | 162* | 162* | 162* | 162* | 162* | 40 | 40 | 40 |
| indices | 9 | 9 | 9 | 9 | 9 | 9 | 9 | 404 |
| stocks | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 404 |
| commodities | 13 | 12 | 12 | 12 | 13 | 12 | 12 | 11 |
| exchanges | 162 | 162 | 162 | 162 | 162 | 162 | 162 | 162 |
| entities | 7* | 7* | 404 | 404 | 404 | 404 | 404 | 404 |

Числа в статических файлах (отмеченных *) — из снимка nginx; живой генератор отдаёт по тем же именам (через заглавное `Sitemap-…`): ar-news 2 338, en-news 4 602, es-news 2 341, kk-news 2 397, ru-news 4 625, *-currencies по 40, en-topics 147, ru-topics 270, *-static 36–37, brokers 21; entities — 404.

## Метрики уникальности шаблонов (5-словные шинглы, числа → 0; en/ru/es/kk/ar/ko/de, zh не включён)

| Шаблон | unique % (среднее / минимум страницы) | шаблон ≥50 % страниц | медиана слов en |
|---|---|---|---|
| coin | 26–33 / 12–18 (de 70, но de-страницы почти пустые) | 62–69 | 712 |
| stock | 18–24 / 8–12 (de 66, пустые) | 72–78 | 552 |
| currency | 13–20 / 9–15 | 68–81 | 461 |
| crypto pair | 23–32 / 18–26 | 59–68 | 112 |
| exchange | 49–51 / 17–19 | 30–34 | 208 |
| broker | en/ru 57–58, остальные 40–47 / 25–47 | 30–49 | 415 |
| commodity | 66–83 / 22–35 | 10–18 | 2 900 |
| news | 83–88 / 64–84 | 9–13 | 417 |
| analysis | 93–97 / 85–94 | ≈1 | 2 881 |
| topic | 93–99 / 51–99 | 0–2 | 381 |

## Что не проверено

- Search Console / GA4 / CrUX / DataForSEO недоступны: не знаю, сколько из 26 797 URL реально проиндексировано, какие URL Google считает мягкими 404, какую версию sitemap (статический снимок или генератор) Google сейчас читает и как давно, есть ли ручные меры или потеря видимости.
- Googlebot-рендеринг не проверялся: запросы шли с браузероподобным UA и Accept-Language: en по сырому HTML; поведение для UA Googlebot, HTTP/2, сжатие (gzip/br) файлов sitemap и их доставка через CDN не сверялись. JS-ссылки и контент, появляющийся только после гидратации, не оценивались.
- Не обходил каждый URL живого генератора: проверено ~2 500 URL выборками (245 + 1 473 + 1 072 цели hreflang + 360 аналитики и т. д.), плюс данные прежнего полного обхода 6 126 + 2 101 URL (перепроверено выборкой 59/59). Доли в находках — по выборке, размеры выборок указаны.
- Метрики уникальности считал по 5-словным шинглам с нормализацией чисел на выборках 11–47 страниц на шаблон и локаль (не по всем 231 монетам/162 биржам); для zh метрика (символьные 8-граммы) менее надёжна и в выводы не включена. Это эвристика, а не измерение «уникального контента» в смысле Google.
- Качество перевода не оценивали носители языков: признаки машинного перевода (Zitate, Дәйексөздер, الاقتباسات) — единичные лексические наблюдения; был ли человеческий пересмотр — неизвестно. Культурные профили плагина есть только для DACH; для kk, ar, zh, ko использован default-профиль, формат чисел/дат проверен выборочно (метаописания de/es/ru — корректные десятичные запятые; ar/zh/ko — точка).
- Причины (кэш/ISR, nginx, билд-пайплайн) — гипотезы по внешним признакам: заголовкам и характеру несовпадений. Доступа к серверу и репозиторию нет, поэтому «кто положил статические файлы» и «почему hreflang устаревает» не установлено.
- Не проверялись: hreflang в HTTP-заголовках и в самих sitemap (xhtml:link — их нет), image/video/news-расширения sitemap (не используются), полная валидация JSON-LD, Bing/Yandex-индексация и IndexNow, внешние ссылки/ссылочный профиль, лог-анализ краулинга, пагинация `?page=` (закрыта в robots.txt), журнал изменений sitemap во времени.
- Недосчитано/не доведено по требованию координатора (остановка работ): доли взаимности hreflang по сырью (6 несвязанных из 636 связей — не разбирал причину), полный разбор H6 для брокеров/бирж по всем 162 сущностям, проверка lastmod на выборке >18 страниц, культурная адаптация (CTA, правовые ссылки) по профилям. Собранные данные лежат в /private/tmp/claude-501/-Users-vitalyn-MyDocuments-00-My-Projects-UNUM-site-audit/f400758e-7613-4e33-a79c-ea2e77d2b47a/scratchpad/ext/work-sitemap/ (c1_res.json, c5_res.json, b1_res.json, b1b_res.json, d1_res.json, files_analysis.json, genurls.json).
- Судьба URL после исправлений: свёл только состояние на 03.11.2026 ≈19:00–19:50 UTC; сайт меняется (за час сходились наборы hreflang у монет/акций, +1 страница RTX стала полной).
