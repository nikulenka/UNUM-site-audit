# Search Experience (SXO) — theunum.io

Дата проверки: 03.11.2026. Методология: claude-seo v2.5.0 (`agents/seo-sxo.md`, `skills/seo-sxo/SKILL.md`, `page-type-taxonomy.md`, `user-story-framework.md`, `persona-scoring.md`). Страницы сайта отрендерены `render_page.py --mode always` (desktop) и `capture_screenshot.py` (mobile 375×812), разобраны `parse_html.py`.

**SXO Gap Score: 53/100.** Это отдельная оценка, не SEO Health Score: среднее по шести ключевым страницам. Типы страниц в целом совпадают с выдачей. Проигрыш — в глубине, доверии и данных: рейтинг брокеров без методики и с партнёром на первом месте, календарь с ошибками в данных, конвертер валют спрятан в конец страницы, заголовки не содержат интентных слов («price», «news», «converter»).

## Источник данных о выдаче и его ограничения

Выдача снята инструментом WebSearch 03.11.2026. Это **не выдача Google**: инструмент отдаёт результаты для США, без блоков People Also Ask, рекламы, связанных запросов, AI Overview и колдунщиков (виджет курса, Top stories). Позиции в нём не равны позициям в Google. В выдаче много мусора — взломанные и паразитные страницы на чужих доменах (`*.calpoly.edu/news/…`, `postecards.poste.it/…`, `*.csir.co.za/…`, `medadsabz.com`, `hackmd.io`, `gumroad.com` и т.п.); при классификации они отброшены. Поэтому пользовательские истории и персоны опираются на заголовки и описания реальных результатов, а не на PAA и рекламу. **theunum.io не встретился ни в одном из шести наборов результатов** — это наблюдение по инструменту, а не утверждение о позициях в Google.

## 1. Картина выдачи и соответствие типа страницы

| Запрос | Что в выдаче (без мусора) | Доминирующий тип | Страница theunum.io | Тип страницы | Вердикт |
|---|---|---|---|---|---|
| bitcoin price | ledger.com/coin/price/bitcoin, kraken.com/…/prices/bitcoin, coinlore.com/coin/bitcoin — котировки (3); fortune.com «price of bitcoin 07 28 2026», arynews «Bitcoin Price Today against US Dollar», financefeeds ×2, coingape, coindesk ×2 (2018), decrypt (2020) — статьи «price today» (9) | Blog/News «price today» 75 % (многие устарели) + Tool 25 % | `/en/coin/bitcoin` | Tool (котировка, график, конвертер) | ALIGNED по интенту «текущая цена»; формат расходится: в выдаче статьи с датой в заголовке |
| usd to eur | riamoneytransfer, pluang ×2, upstox, exiap, currencyconvert.online, allratestoday ×2 — конвертеры; poundsterlinglive — страница курса | Tool 100 % (9/9) | `/en/currency/usd-eur` | Tool формально (конвертер есть), но он последним блоком | MISMATCH MEDIUM — в выдаче конвертер на первом экране, у нас — в конце |
| crypto converter | crypto.utils.com, utilszone, koinx, calculators.sg, binance.us/convert, dextools — веб-конвертеры; приложения App Store, расширения Chrome, плагины WordPress, npm; блог blockbee | Tool ≈ 93 % | `/en/tools/converter` | Tool, конвертер на первом экране mobile | ALIGNED |
| economic calendar | tradingview, babypips ×2, xtb ×2, 5paisa, forexsrovnavac, calendarx — календари (8); wikipedia, CFI, investing.com/education, enkash, tradingview support, 5paisa guide, financefeeds guide — определения и гайды (7); barchart, tmx — продукты (2) | Смешанная: Tool 47 %, Blog 41 % | `/en/tools/economic-calendar` | Tool | ALIGNED с большинством, без объясняющего слоя |
| best forex brokers | benzinga ×2, bankrate, fxempire, fxstreet, forexbrokers.com, daytrading.com ×2, altfins, aol, nasdaq, investingintheweb, tradersunion, peopledaily ×2 | Comparison 100 % | `/en/ratings/brokers` | Comparison (таблица) | ALIGNED по типу, но без редакционного слоя, который есть у всей выдачи |
| bitcoin news | cryptoslate /news/bitcoin ×2, coingape /category/bitcoin-news, newsweek /topic ×2, analyticsinsight /topic — хабы (6); bitcoinnews.com ×2, tradingview news, investorplace, gfinity, binance square, techbullion — статьи (9); приложение, подкаст (2) | Фрагментированная: статьи 53 %, хабы 35 % | `/en/news/topic/bitcoin` | Хаб новостей (в таксономии плагина ближе всего Blog/listing) | ALIGNED с хабами |

## 2. Gap-анализ по 7 измерениям

| Страница | Тип (15) | Глубина (15) | UX (15) | Schema (15) | Медиа (15) | Авторитет (15) | Свежесть (10) | Итого |
|---|---|---|---|---|---|---|---|---|
| `/en/coin/bitcoin` | 13 | 7 | 11 | 8 | 11 | 5 | 9 | **64** |
| `/en/currency/usd-eur` | 9 | 8 | 7 | 7 | 9 | 6 | 9 | **55** |
| `/en/tools/converter` | 15 | 4 | 11 | 5 | 9 | 4 | 9 | **57** |
| `/en/tools/economic-calendar` | 11 | 4 | 7 | 5 | 5 | 3 | 6 | **41** |
| `/en/ratings/brokers` | 10 | 4 | 9 | 4 | 7 | 3 | 2 | **39** |
| `/en/news/topic/bitcoin` | 13 | 5 | 10 | 9 | 10 | 4 | 10 | **61** |
| **Среднее** | | | | | | | | **53** |

Обоснования (наблюдения 03.11.2026):
- **coin/bitcoin.** Цена и изменение видны на первом экране mobile (77,598.54, +0.91 %), есть график 1W–1Y и переключатель UNUM/TradingView. Title «Bitcoin | UNUM» и H1 «Bitcoin» — без слова «price». Около 90 % текста — общий шаблон (см. Content, п. 4). Источник котировок не назван, хотя страница советует «check the update time and quote source». Schema: `Thing`, `BreadcrumbList`; чего ждёт выдача, по WebSearch не видно, поэтому оценка нейтральная.
- **currency/usd-eur.** Первый экран mobile — курс и график; блок «Fiat converter» последний в `main` (символ 2 842 из 2 922). H1 «USD/EUR». Description склеен: «exchange rate: 0.893304.0.893304–0.897399». Плюс: есть оговорка про индикативный курс («a bank, exchange service or payment provider may quote a different final amount because of its spread and fees»), она отвечает на сигнал выдачи о «mid-market rate». Schema `FAQPage` не учитывалась: FAQ-сниппетов в Google с мая 2026 нет.
- **tools/converter.** Конвертер с полями From/To полностью на первом экране mobile. Title «Currency converter | UNUM» расходится с H1 «Crypto converter»; description — 32 символа («Convert crypto and fiat amounts.»). Поясняющего текста нет: как считается курс, откуда данные, что с комиссиями. Блок «News» на `/en` показывает русские новости (известно по AUDIT P1-7). Schema `WebPage`, без `WebApplication`.
- **tools/economic-calendar.** Таблица на первом экране, есть звёзды важности. Но: события только США (все строки `USD`); строка «FOMC 2026-11-03 4.00» повторяется в каждом дне недели, включая субботу и воскресенье (8 строк); колонка Forecast везде «—»; значения без форматирования («163152000.00», «-105572.00»); время «15:00» без часового пояса; объяснения, что такое календарь и как им пользоваться, нет (а в выдаче половина — определения). Description — «Upcoming macroeconomic events.».
- **ratings/brokers.** Сравнительная таблица с регуляторами, депозитом, спредом, плечом и оценкой. Но первое место — партнёр Axi («TRUSTED PARTNER», 8.7) выше брокеров с 9.2/9.0/8.9; методики, автора и даты нет; разбивки «best for…» нет; в серверном HTML таблицы нет (14 слов в `main` против 561 после рендеринга); H1 «Broker ratings», description «Compare brokers by rating and reviews.». Schema `WebPage`, без `ItemList`.
- **news/topic/bitcoin.** Лента свежих новостей с картинками (`CollectionPage`), но title «Bitcoin | UNUM», H1 «Bitcoin» и description «Bitcoin» — без слова «news»; title совпадает с `/en/coin/bitcoin`. Вводного текста нет. Новости без ссылок на первоисточники (Content, п. 6).

## 3. Пользовательские истории (из сигналов выдачи)

1. **Покупатель брокера.** Как розничный трейдер, выбирающий форекс-брокера, я хочу видеть рейтинг по понятным критериям, потому что боюсь потерять депозит у нерегулируемой компании, но мне мешают усталость от сравнений и непрозрачные рейтинги. *Сигналы:* fxempire — «after testing 80 brokers this year, our experts have identified the 14 best options»; benzinga — лучшие по категориям (Plus500 для мобильных, IG для скорости исполнения, eToro для мульти-активов); сводка выдачи — «regulation and broker fit matter most… check that any broker is licensed by a regulator in your country». Стадия: consideration → decision.
2. **Отправитель денег.** Как человек, меняющий доллары на евро, я хочу знать реальный курс и сколько получу на руки, потому что банк берёт наценку, но мне мешает разброс курсов на разных сайтах. *Сигналы:* upstox — «mid-market rate»; результаты ria money transfer, exiap, currencyconvert.online; сводка — «bank and transfer-service rates usually include a markup over the mid-market rate». Стадия: decision.
3. **Держатель крипты.** Как держатель BTC, я хочу за пару кликов пересчитать сумму в USDT или USD по живому курсу, но мне мешает непонимание, учтены ли комиссии и откуда курс. *Сигналы:* blockbee — «the displayed rate often omits transaction costs»; crypto.utils.com — «fetching prices from reliable crypto market APIs»; binance.us/convert — «2,750+ convert pairs». Стадия: decision.
4. **Макротрейдер.** Как трейдер, я хочу видеть важные события недели по странам с прошлым, прогнозным и фактическим значением в моём часовом поясе, потому что они двигают рынок, но мне мешает шум. *Сигналы:* tradingview — «Economic Calendar: track all major market events»; сводка — «many calendars also show previous, forecast, and actual values, and some let you filter by country or time zone»; wikipedia и CFI — запрос на определение. Стадия: awareness → consideration.
5. **Проверяющий цену.** Как инвестор, я хочу одним взглядом увидеть текущую цену биткоина и изменение за сутки с указанием времени, потому что решаю, действовать ли, но мне мешает, что разные сайты показывают разные цифры. *Сигналы:* заголовки «Bitcoin price today», «Live USD Rates», «Bitcoin Price Today against US Dollar- July 14, 2025»; сводка WebSearch отметила разброс цен $60 000–95 000 между страницами и устаревшие даты. Стадия: awareness/decision.

## 4. Оценки по персонам

| Персона (сигналы) | Страница | Relevance | Clarity | Trust | Action | Итого | Оценка |
|---|---|---|---|---|---|---|---|
| Макротрейдер (tradingview, babypips, xtb; «filter by country or time zone») | `/en/tools/economic-calendar` | 12 | 12 | 5 | 8 | **37** | Critical Mismatch |
| Покупатель брокера (fxempire «tested 80 brokers», benzinga «best by category») | `/en/ratings/brokers` | 17 | 14 | 5 | 14 | **50** | Needs Work |
| Отправитель денег (upstox «mid-market rate», ria) | `/en/currency/usd-eur` | 17 | 11 | 15 | 10 | **53** | Needs Work |
| Читатель новостей о биткоине (cryptoslate, coingape, newsweek hubs) | `/en/news/topic/bitcoin` | 18 | 15 | 9 | 12 | **54** | Needs Work |
| Проверяющий цену («Bitcoin price today», «Live USD Rates») | `/en/coin/bitcoin` | 20 | 21 | 11 | 13 | **65** | Good |
| Держатель крипты (blockbee «omits transaction costs», utils «crypto market APIs») | `/en/tools/converter` | 22 | 22 | 10 | 12 | **66** | Good |

**Слабейшая персона — макротрейдер (37).** Главная проблема — данным календаря нельзя доверять: FOMC «повторяется» каждый день, включая выходные, прогнозов нет, страна одна. Что исправить: убрать дубли событий (одна строка на дату заседания), добавить страны ЕС, Великобритании, Японии и Китая с фильтром по стране и важности, заполнить Forecast или скрыть колонку, форматировать числа (163.15M, -105.6B), показывать часовой пояс и переключатель, добавить под таблицей 150–250 слов «Как читать календарь» со ссылками на события.

**Системная проблема по всем персонам — Trust (5–15 из 25).** Нигде не назван источник данных: ни котировок, ни курсов, ни календаря. В рейтинге нет методики, а партнёр стоит первым. Рекомендация: строка «Data: <провайдер>, updated <время, TZ>» на всех инструментах; страница методики рейтинга; пометка «Sponsored» вместо «TRUSTED PARTNER».

## 5. Находки

### 1. [High] «best forex brokers»: таблица без методики, партнёр первым, контент только на клиенте

Тип страницы совпадает с выдачей (Comparison), но у всех сравнений в выдаче есть редакционный слой: методика («after testing 80 brokers»), «best for …», дата и автор. На `/en/ratings/brokers` ничего этого нет. Первое место — партнёр Axi с оценкой 8.7 выше Pepperstone 9.2 и IC Markets 9.0, с меткой «TRUSTED PARTNER» и единственной кнопкой «Open account» (партнёрский `go.theunum.io/z0lo3jsw`). В серверном HTML таблицы нет (14 слов в `main`). H1 «Broker ratings», description 38 символов. **Рекомендация:** сортировка по оценке, партнёр — отдельный блок «Sponsored»; сверху 150–300 слов методики со ссылкой на полную; разбивка «Best for beginners / low spreads / stocks / high leverage»; плюсы и минусы в карточке; дата «Updated»; таблица в SSR; title вида «Best Forex Brokers 2026: Ratings & Comparison | UNUM»; `ItemList`.

### 2. [High] «economic calendar»: ошибки в данных и одна страна

Строка «FOMC · 2026-11-03 · 4.00» стоит в каждом дне со вторника 03.11 по вторник 10.11, включая субботу и воскресенье (8 строк в недельном виде). Все события — `USD`. Forecast везде «—». Числа не отформатированы («163152000.00»). Время без часового пояса. Объясняющего текста нет при смешанной выдаче (41 % — определения и гайды). **Рекомендация:** см. «Слабейшая персона» выше; title «Economic Calendar — Today's Events, Forecasts & Actuals | UNUM», description 120–160 символов.

### 3. [Medium] «usd to eur»: конвертер в конце страницы

В выдаче 9 из 9 — конвертеры. На `/en/currency/usd-eur` первый экран mobile — курс и график, а «Fiat converter» — последний блок `main`, после «Latest news» и «About». H1 «USD/EUR», description склеен (AUDIT P2). Страницы `/en/currency/*` не попадают в отдаваемый `sitemap.xml` (AUDIT P0-1). **Рекомендация:** поставить конвертер (сумма + From/To) сразу под курсом; H1 «US Dollar to Euro (USD/EUR) — rate and converter»; прямо под конвертером — фраза про mid-market и наценку банков (она уже есть ниже по странице).

### 4. [Medium] «bitcoin price»: в title нет «price», каннибализация с хабом новостей и парами

`/en/coin/bitcoin` и `/en/news/topic/bitcoin` имеют одинаковый title «Bitcoin | UNUM». На тот же интент работают ещё `/en/pairs/btc-usd` («BTC/USD: price, chart and performance») и `/en/pairs/btc-usdt`. В выдаче 9 из 12 — материалы с «price today» и датой в заголовке. **Рекомендация:** title «Bitcoin Price Today (BTC/USD) — Live Chart | UNUM», H1 «Bitcoin (BTC) price»; заменить шаблонный абзац на читаемую сводку «Bitcoin price today, 3 November 2026: $77,598, +0.91 % за 24 ч, диапазон …» с округлёнными числами и источником; на `/pairs/btc-usd` поставить canonical или явную ссылку на `/coin/bitcoin` либо развести интенты (пара — для трейдинга, монета — справка).

### 5. [Medium] «crypto converter»: title не совпадает с H1, нет поясняющего слоя

Инструмент на первом экране — хорошо. Но title «Currency converter | UNUM» против H1 «Crypto converter», description 32 символа, ни слова о том, откуда курс и учтены ли комиссии (это ключевой вопрос из blockbee), блок новостей на русском на `/en` (AUDIT P1-7). **Рекомендация:** title «Crypto Converter — BTC, ETH, USDT to USD Live | UNUM»; под конвертером 100–200 слов: источник курса, частота обновления, «комиссии бирж не учтены»; популярные пары ссылками (уже есть блок «Popular pairs»); `WebApplication`.

### 6. [Low] «bitcoin news»: хаб без слова «news» и без вводного текста

`/en/news/topic/bitcoin`: title и H1 «Bitcoin», description «Bitcoin», H2 нет. **Рекомендация:** title «Bitcoin News Today — BTC Market Updates | UNUM», H1 «Bitcoin news», 1–2 предложения вводного текста, ссылки на `/en/coin/bitcoin` и аналитику по BTC.

### 7. [Low] Короткие description у ключевых страниц

У 89 из 137 страниц `en` description короче 70 символов, в том числе у конвертера (32), календаря (30), рейтинга брокеров (38) и страниц брокеров («High leverage · Cyprus»). **Рекомендация:** для шаблонов — 120–160 символов, где сказано, что получит пользователь (курс, конвертер, сравнение по N критериям).

### 8. [Info] Первый экран: рекламный баннер над H1

На всех пяти снятых mobile-страницах первым под шапкой идёт баннер «axi | Trade your edge», затем хлебные крошки и H1; нижнюю пятую часть экрана занимает cookie-баннер. Основной контент всё равно виден на первом экране (цена, конвертер, таблица), так что это не блокер, а наблюдение для приоритизации UX.

## 6. Приоритеты

1. Рейтинг брокеров: партнёр — вне нумерации и с пометкой «Sponsored», методика, «best for», дата, SSR-таблица (персона 50, тип совпадает — максимальный эффект на доверие).
2. Календарь: исправить дубли FOMC, добавить страны, прогнозы, часовой пояс и объясняющий текст (слабейшая персона, 37).
3. Источник данных и время обновления на всех инструментах (системный Trust).
4. `/en/currency/*`: конвертер на первый экран (выдача — 100 % конвертеры).
5. Title, H1 и description с интентными словами: price, news, converter, best brokers; развести `coin/bitcoin` и `news/topic/bitcoin`.

## 7. Ограничения

- Выдача — WebSearch (США), не Google: нет PAA, рекламы, связанных запросов, AI Overview, колдунщиков; есть мусорные результаты, отброшены вручную. Классификацию по реальной выдаче Google (лучше по целевым странам и через DataForSEO или SERP API) нужно повторить.
- Позиции theunum.io, частотность и CTR неизвестны (нет GSC, GA4, DataForSEO).
- Оценивалась только локаль `en` и шесть запросов; `ru` и другие рынки, а также запросы вроде «eur usd», «gold price», «crypto news» не проверялись.
- Schema конкурентов не проверялась — баллы Schema нейтральные, по наличию типов из таксономии плагина.
- Wireframe (IST/SOLL) не строились — не запрашивались.
- Скриншоты mobile — в рабочей папке аудитора (`scratchpad/ext/work-content/shots/`), в репозиторий не копировались.
