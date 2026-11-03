# Content Quality / E-E-A-T — theunum.io

Дата проверки: 03.11.2026. Методология: claude-seo v2.5.0 (`agents/seo-content.md`, `skills/seo-content/SKILL.md`, `eeat-framework.md`, `eeat-scoring-guide.md`, `quality-gates.md`). Сайт финансовый — YMYL, планка доверия повышенная. Основная локаль оценки — `en`.

Все оценки ниже — эвристики плагина, а не внутренние сигналы Google (Google не публикует численных весов E-E-A-T). Данных GSC, GA4, DataForSEO и ссылочного профиля нет — трафик, позиции и внешний авторитет не оценивались.

## Итоговые оценки

**Content Quality Score: 40/100.** Аналитика сильная по глубине и источникам, но доверие подрывают нераскрытые партнёрские ссылки в редакционных текстах, партнёр на первом месте рейтинга брокеров вне порядка оценок, ошибочные автоссылки на мем-токены и массовые шаблонные страницы с 86–100 % общего текста.

| Фактор E-E-A-T | Балл | На чём основано |
|---|---|---|
| Experience | 7/20 | В аналитике есть собственные таблицы сценариев и графики с подписями, но нет признаков личного опыта (своих сделок, данных, тестов). Новости — пересказ без первоисточников. |
| Expertise | 9/25 | Подписи и страницы авторов есть, но без биографии и квалификации; на всю выборку два автора; ошибки привязки сущностей (Apple → мем-токен); артефакты машинного перевода в старых новостях. |
| Authoritativeness | 7/25 | Внешнее признание не проверялось (нет данных о ссылках и упоминаниях). На сайте: About на 174 слова без команды, нет редакционной политики и методики рейтингов; соцсети в подвале есть. |
| Trustworthiness | 13/30 | Плюсы: юрлицо, лицензия IFZA, адрес и дата редакции на юридических страницах, дисклеймеры в новостях, даты публикации. Минусы: нераскрытые партнёрские ссылки, партнёр на 1-м месте рейтинга, обещанная «Advertising and Partnerships Policy» не опубликована, `/en/contacts` — 404, 9 из 47 статей аналитики без дисклеймера. |
| **Итого E-E-A-T** | **36/100** | Полоса «Weak» (30–49) по `eeat-scoring-guide.md`. |

**AI Citation Readiness: 50/100.** В аналитике — иерархия H2, таблицы, цифры с источниками (TrendForce, IEA, EIA, OPEC, SEC, Fed), ответ в лиде. Минусы: новости без ссылок на первоисточники; шаблонные страницы дают одинаковый генерический текст; ответы FAQ на страницах котировок не попадают в серверный HTML (Radix-аккордеон рендерит пустой контейнер).

## Выборка

Все страницы получены 03.11.2026 через `render_page.py` плагина (`--mode never` для SSR, `--mode always` для страниц с клиентским рендерингом), не больше 3 параллельных запросов.

- Новости `en`: 19 шт. — 15 текущих (03.11) и 4 старых (февраль–июнь 2026, из sitemap).
- Аналитика `en`: все 47 живых статей из файлов живого генератора sitemap.
- Шаблоны: `/coin/*` — 15 (bitcoin, bnb, binancecoin, xrp, ripple, apple-2, oracle-4, dog-with-apple-in-mouth, memory, debt, company, blackrock, claude, scamcoin, elon-musk), `/stock/*` — 3, `/pairs/*` — 3, `/currency/*` — 3 (`en/usd-eur`, `de/usd-eur`, `de/eur-gbp`), `/commodity/*` — все 14, `/ratings/brokers/*` — 3 + хаб, `/ratings/exchanges/*` — 3 + хаб.
- Доверие: `/en/about`, `/en/disclaimer`, `/en/terms-of-use`, `/en/privacy-policy`, `/en/advertising`, `/en/support`, `/en/authors`, обе страницы авторов, `/en/contacts` и ещё 8 возможных адресов политик.
- Локали: 3 статьи в 2–8 версиях (`en/ru/es/de/kk/ar/zh/ko`).
- Скрипты плагина: `content_quality.py` (23 текста), `metadata_template.py` (137 пар title/description `en` из `seo.json` и `extra/seo-live-sample.json`), `parse_html.py`, `capture_screenshot.py`.

## Что работает

- **Аналитика — содержательная.** Медиана 2 615 слов (958–7 825), 8–12 разделов H2, таблицы, собственные графики с подписями. В 38 из 47 статей есть ссылки на первоисточники (медиана 4). Пример: `/en/analysis/read/why-oil-prices-are-falling-what-factors-will-determine-prices-until-end-2026` ссылается на opec.org, iea.org, ief.org, ice.com, eia.gov. В тексте есть оговорки вроде «These are industry forecasts, not confirmed changes in procurement prices directly for Apple».
- **Подпись и даты видны.** На всех 15 текущих новостях и 47 статьях аналитики есть автор со ссылкой на его страницу, дата публикации и дата правки; `NewsArticle` содержит `author.url`, `datePublished`, `dateModified`.
- **Юридические страницы полные.** На Disclaimer, Terms и Privacy указаны «Unum Innovations FZCO», «IFZA License No. 40871», адрес в Dubai Silicon Oasis, email и «Last Updated: 25 June 2026». Disclaimer прямо говорит, что компания не финансовый советник и получает вознаграждение от партнёров (§4).
- **Дисклеймер в новостях.** На всех 15 текущих новостях есть «This material is prepared solely for informational purposes and does not constitute financial advice or a recommendation.»
- **Часть шаблонов с уникальным текстом.** 10 из 14 страниц `/commodity/*` содержат по 1 955–5 125 слов (gold, copper, platinum, brent и др.). Страницы брокеров пересекаются по тексту лишь на 24–32 %, у каждой разобраны типы счетов.
- **Переводы — настоящие, не копии.** В `ar/zh/kk/ko` версиях статьи текст на своём письме: например, `ar` — 18 580 арабских символов против 667 латинских.
- **Метаданные не шаблонные.** `metadata_template.py` по 137 страницам `en`: `site_risk: low`, `templated_ratio: 0.0`, повторяющихся CTA нет.
- **Нет «воды».** `content_quality.py` по аналитике: `filler_score` 0, `ai_pattern_score` 0–10, `overall_quality` 76–85.

## Находки

### 1. [High] Партнёрские ссылки на CFD-брокера Axi в аналитике не помечены как реклама

**Что:** в 5 из 47 статей `/en/analysis/read/*` в редакционный текст встроена ссылка `go.theunum.io/tmo2p4al`. Она отвечает `302` на `https://www.axi-solaris.com/eu/live-account?token=CXD44272_556439_Axi&affid=44272&utm_source=affiliates&utm_medium=affiliates`. У ссылок `rel="noopener noreferrer"`, без `sponsored` или `nofollow` (в данных редактора стоит `nofollow`, но в отрендеренный HTML он не попадает). Пометок «реклама», «спонсорский материал» или «партнёрский материал» на страницах нет. В 2 из 5 статей нет даже общего дисклеймера.

| Статья | Анкор | Дисклеймер |
|---|---|---|
| `/en/analysis/read/how-silver-prices-will-behave-after-fed-rate-hike` | «View CFD conditions for silver at AXI» | нет |
| `/en/analysis/read/what-will-happen-bitcoin-growth-factors-risks-three-scenarios-coming-months` | «Axi Copy Trading» (раздел «How to Use Scenario Analysis in Copy Trading») | нет |
| `/en/analysis/read/ai-boom-borrowed-money-who-profits-from-artificial-intelligence-who-risks-not` | «Learn more about AXI tools» | есть |
| `/en/analysis/read/who-will-buy-bitcoin-next-market-seeks-new-buyer-after-etf-strategy` | «broker Axi» | есть |
| `/en/analysis/read/why-bitcoin-delivers-less-profit-with-each-cycle-what-investors-can-expect-by` | «Axi» | есть |

**Как воспроизвести:** `curl -s -H 'Accept-Language: en' https://theunum.io/en/analysis/read/how-silver-prices-will-behave-after-fed-rate-hike | grep -o '<a[^>]*go.theunum.io[^>]*>'` → `rel="noopener noreferrer"`. `curl -sI https://go.theunum.io/tmo2p4al` → `302`, `affid=44272`.

**Почему важно:** это YMYL-тема (CFD, копитрейдинг). Реклама, не отличимая от редакционного текста, — прямой удар по Trust. Это противоречит собственным правилам сайта: Disclaimer §4 — «Such content is clearly labelled», Terms — «Advertising content is distinguished from editorial content at all times». Google требует помечать партнёрские и платные ссылки `rel="sponsored"` или `nofollow`; без пометки они подпадают под link spam.

**Рекомендация:** ко всем ссылкам `go.theunum.io/*` (и в редакторе, и в рендере) добавить `rel="sponsored noopener"`. В статьях с партнёрскими ссылками над текстом поставить пометку «Партнёрский материал / Advertising» и предупреждение о рисках CFD. Проверить в CMS все локали: ссылка переходит в переводы вместе с текстом.

### 2. [High] В рейтинге брокеров партнёр стоит первым, хотя его оценка ниже, чем у пяти конкурентов

**Что:** на `/en/ratings/brokers` (таблица отрисовывается на клиенте, проверено Playwright, desktop и mobile) первая строка — Axi с меткой «TRUSTED PARTNER», оценка 8.7, кнопка «Open account» ведёт на `go.theunum.io/z0lo3jsw` (`302` на тот же партнёрский URL Axi, `affid=44272`), промоблок «Claim your First Deposit Bonus». Ниже стоят брокеры с более высокой оценкой: Pepperstone 9.2, IC Markets 9.0, Interactive Brokers 8.9, Vantage 8.9, Saxo Bank 8.9. Кнопка «Open account» есть только у партнёра. Нигде не объяснено, как формируется порядок и общая оценка: на странице брокера написано «Weighted score, not the average of the bars», но веса не раскрыты. Страницы методики нет (`/en/methodology` → `307` на `/en/login`). На страницах брокеров нет автора обзора и даты обновления.

**Как воспроизвести:** открыть `https://theunum.io/en/ratings/brokers` в браузере (снимок mobile: первая карточка — Axi «TRUSTED PARTNER» с кнопкой «Open account»). В серверной разметке: `curl -s -H 'Accept-Language: en' https://theunum.io/en/ratings/brokers | grep -o 'TRUSTED PARTNER' | wc -l` → 3, и ровно одна запись `isPartner":true` в RSC-данных.

**Почему важно:** рейтинг, где первое место занимает платный партнёр, а подпись звучит как оценка («trusted»), а не как реклама («Sponsored»), — классический признак недоверия для YMYL. Disclaimer §4 признаёт, что за места в рейтингах платят, но на самой странице это не раскрыто.

**Рекомендация:** либо сортировать по оценке, а партнёра выделять отдельным блоком «Реклама / Sponsored» вне нумерации, либо переименовать метку в «Sponsored» и пояснить её рядом. Опубликовать страницу методики (критерии, веса, источники данных о регуляторах, дата пересмотра) и ссылаться на неё из хаба и каждой карточки. Добавить автора и дату «Reviewed on» на страницы брокеров. Отдельно юристу стоит проверить промо «First Deposit Bonus» и плечо «1:1000» рядом со ссылкой на `axi-solaris.com/eu/` — соответствие требованиям к рекламе CFD мы не оценивали.

### 3. [High] Автоссылки ведут на мем-токены вместо компаний, о которых идёт речь

**Что:** движок автоссылок привязывает названия компаний к одноимённым крипто-токенам с почти нулевой капитализацией.
- `/en/analysis/read/apple-increases-revenue-but-loses-margin-whats-risk-stocks` — «For Apple, Samsung…»: слово «Apple» ведёт на `/ru/coin/apple-2`, токен «Apple», «Market-cap rank: #10102. Market cap for Apple: 17.44K».
- `/en/news/read/analysts-forecast-s-p-500-earnings-at-500-by-2028` — «Oracle» ведёт на `/ru/coin/oracle-4`, токен «oracle», «Market-cap rank: #11598», капитализация 10.08K.
- Обратный эффект на шаблонах: в блоке новостей токена `/en/coin/apple-2` — новости Apple Inc. («Apple Unveils First MacBook Pro with OLED Display…»), на `/en/stock/rtx` (Raytheon) — новость «Nvidia GeForce RTX 5080 Prices Reach $2,000», на `/en/stock/gold-2` (российский БПИФ «Золото.Биржевой УК ВИМ», цена 2.65) — новости о спотовом золоте по $3 950.

**Почему важно:** в YMYL неверная привязка сущности — фактическая ошибка. Читатель статьи о бумагах Apple попадает на мем-токен с капитализацией $17 тыс. Это вредит и Expertise (точность), и Trust.

**Рекомендация:** ограничить автоссылки словарём проверенных сущностей (тикер + тип актива), учитывать раздел статьи (`articleSection: Companies` → акции, а не монеты). Не ссылаться на монеты ниже порога капитализации. Новости на страницы инструментов подбирать по ID сущности, а не по совпадению строки. Исправить две найденные ссылки.

### 4. [High] Массовые шаблонные страницы с одинаковым текстом, включая мем-токены и дубли

**Что:**
- **`/coin/*`**: текст блока «About cryptocurrency» совпадает между страницами на 86–96 % (6-словные шинглы после замены чисел и названия; bitcoin, bnb, dog-with-apple-in-mouth, oracle-4). Шаблон сам об этом говорит: «A consistent template makes it easier to scan different TheUnum hubs». В тексте сырые значения: «The latest available value for Bitcoin is 77,644.9455332… Data was updated at 2026-11-03T18:58:01.371Z». Фраза «Digital assets can also react to network development…; stocks to company results, dividends…; indices to their constituents…» одинакова для монет, акций и индексов.
- **`/stock/*`**: `/en/stock/rtx` и `/en/stock/msci` совпадают на 100 %. Акции и монеты — на 85 %. Description акции — просто тикер («RTX»), название компании нигде не указано.
- **В живом sitemap `en` 231 монета**, среди них страницы мем-токенов с названиями обычных слов и компаний, все `index, follow`: `/en/coin/memory` (ранг #16205, капитализация 0.32), `/en/coin/company` (#13493, 5.05K), `/en/coin/blackrock` (#10762, 13.51K), `/en/coin/claude` (#10655, 14.02K), `/en/coin/elon-musk` (#12631, 6.97K), `/en/coin/scamcoin` (#2045), а также `eat-trade-fart`, `niccagewaluigielmo42069inu`, `harrypottertrumphomersimpson777inu`.
- **Полные дубли** с canonical на себя и одинаковым title: `/en/coin/bnb` ≡ `/en/coin/binancecoin` («BNB | UNUM», 100 % совпадение текста) и `/en/coin/xrp` ≡ `/en/coin/ripple` («XRP | UNUM», 100 %).
- **`/pairs/*`**: 94–112 слов, совпадение 64–97 %; «The latest available value is 77,611.47250503»; производительность за неделю–год пустая («1 week — 1 month —»).
- **`/ratings/exchanges/*`**: 85–217 слов. Tokpie — «About: Spot · Hong Kong», и всё. Много пустых полей «—» («Maker / taker —», «Spot maker —»).
- **`/commodity/*`**: 4 из 14 — тонкие: coffee 165, corn 156, sugar 166, wheat 160 слов. На вопрос «What is Corn?» ответ «CBOT corn continuous front-month futures series.»

**Почему важно:** спам-политика Google о массовом контенте (scaled content abuse) прямо называет множество страниц без добавленной ценности, в том числе созданных автоматически. Тысячи почти одинаковых страниц, особенно мем-токенов без поискового спроса, размывают оценку качества сайта целиком (helpfulness теперь часть core-алгоритма).

**Рекомендация:** (1) оставить в индексе монеты по порогу (например, топ-500 по капитализации или наличию своих новостей и аналитики), остальным — `noindex` и исключение из sitemap; (2) склеить дубли 301 (`binancecoin` → `bnb`, `ripple` → `xrp`); (3) заменить генерический блок на данные конкретной сущности: описание проекта или компании, эмитент, сектор, ссылки на первоисточники, своя аналитика; округлять числа, даты писать по-человечески; (4) для акций указать название компании в title, H1 и description; (5) доработать 4 агротовара до уровня остальных 10.

### 5. [Medium] Авторство без экспертизы: нет биографий, имя «Жека» в title, анонимный «Editor»

**Что:**
- Вся выборка написана двумя людьми: 47 из 47 статей аналитики — Ksenia Pivneva, 15 из 15 текущих новостей — Evgenia Sliv. На `/en/authors` их только двое; title страницы — «UNUM».
- На страницах авторов только H1 и список ссылок на статьи — ни фото, ни биографии, ни должности, ни квалификации, ни соцсетей. `/en/authors/zheka`: title «Жека | UNUM», description «Жека», в JSON-LD `Person.name: "Жека"`, хотя H1 и подпись в статьях — «Evgenia Sliv». `/en/authors/kseniya-pivneva`: title «Ксения Пивнева | UNUM» на английской странице.
- Имя автора в разных локалях пишется по-разному: «Evgenia Sliv» (en), «Eugenia Sliv» (es), «Sliv Evgeniya» (de); «Ksenia Pivneva» (en) и «Kseniya Pivneva» (de).
- У старых новостей вместо автора — «Editor» без ссылки и без `author` в JSON-LD: `/en/news/read/meta-plans-to-secure-nuclear-power-to-expand-ai-infrastructure`, `/en/news/read/robinhood-has-reduced-its-staff-by-10-and-will-spend-28-million-to-simplify-its-governance-structure`, `…/microsoft-and-quantinuum-reduced-quantum-calculus-logic-errors-by-800-times`, `…/stablecoins-as-the-new-global-unit-of-account-why-2026-will-be-the-year-of-usdtusdc-dominance`.

**Почему важно:** для YMYL Google в первую очередь задаёт вопрос «Who created it?». Подпись без биографии и квалификации почти ничего не добавляет к Expertise, а разные написания одного имени мешают связать автора с его работами.

**Рекомендация:** на каждой странице автора — фото, 80–150 слов биографии с релевантным опытом (рынки, крипто, образование), ссылки на профили (LinkedIn, X), раздел «Reviewed by» для аналитики. В `Person` — `jobTitle`, `sameAs`, `image`. Одно латинское написание имени во всех латинских локалях, title страницы автора — на языке локали. Старые материалы от «Editor» привязать к реальному автору или к странице редакции.

### 6. [Medium] Новости без ссылок на первоисточники

**Что:** в 19 из 19 проверенных новостей `en` нет ни одной внешней ссылки. Источники названы только по имени, без ссылки на публикацию: «said Ed Yardeni, president of Yardeni Research» (`/en/news/read/analysts-forecast-s-p-500-earnings-at-500-by-2028`), «Morgan Stanley has cut its price target for Coinbase from $258 to $120» (`/en/news/read/morgan-stanley-downgrades-coinbase-bearish-halves-price-target`). Для сравнения: в аналитике первоисточники есть в 38 из 47 статей.

**Почему важно:** новостной и финансовый контент — YMYL. Без ссылки на первоисточник читатель и асессор не могут проверить цифры. Пересказ без атрибуции к тому же ничем не отличается от сотен других агрегаторов.

**Рекомендация:** в шаблоне новости — обязательное поле «Source» со ссылкой на первоисточник (пресс-релиз, регулятор, отчёт, X-пост) и вывод его под текстом. Для цифр рынка — ссылка на источник данных.

### 7. [Medium] Нет редакционной политики, методики и обещанной рекламной политики; контакты — 404

**Что:**
- Disclaimer (§4) и Terms ссылаются на «Advertising and Partnerships Policy», но ссылки на неё нет. Проверенные адреса отдают 404: `/en/advertising-policy`, `/en/advertising-and-partnerships-policy`, `/en/partnership-policy`, `/en/partners-policy`. В подвале есть только «Public offer for advertising services».
- Нет страницы редакционной политики и политики исправлений (`/en/editorial-policy`, `/en/editorial` — 404) и методики рейтингов.
- `/en/contacts` отдаёт 404, хотя есть в отдаваемом `sitemap.xml` (`sitemap-en-static-1.xml`). Контакты — только email `info@theunum.io` в подвале и форма на `/en/support` (title «UNUM»).
- `/en/about` — 174 слова общих принципов («Clarity… Honesty… Community»), без команды, юрлица, адреса и редакционного процесса. Упомянуты подкасты, но ссылки на них нет.
- Подвал с юрлицом, лицензией и email рендерится только на клиенте: в серверном HTML нет `<footer>`, данные лежат лишь в RSC-JSON (`"companyInfo":{"company":"Unum Innovations FZCO",…}`).
- В подвале рядом стоят «Create account» и рекламный партнёр, но страницы «Как мы зарабатываем» нет. На `/en/advertising` продаётся «Native article — We tell the product story in editorial voice… The piece keeps working in search», и не сказано, как такие материалы помечаются.

**Почему важно:** «How / Why» в тесте Google — прозрачность процесса и мотивов. Для финансового медиа, которое продаёт нативные статьи и места в рейтингах, отсутствие опубликованных правил разделения рекламы и редакции — существенный пробел в Trust.

**Рекомендация:** опубликовать и связать из подвала, About и каждой статьи: Editorial Policy (источники, проверка фактов, использование машинного перевода и ИИ, исправления), Advertising and Partnerships Policy (как помечаются нативки, рейтинги, реферальные ссылки), Ratings Methodology. Восстановить `/en/contacts` (или 301 на `/en/support`) с юрлицом и адресом. Расширить About: команда, редакторы, юрлицо, год основания. Отдавать подвал в SSR.

### 8. [Medium] Признаки непроверенного машинного перевода

**Что:**
- Все локальные версии структурно идентичны и выходят почти одновременно. Новость Tom Lee: `ru` 14:15:35, `ko` 14:15:37, `de` 14:15:40, `es` 14:15:42, `en` 14:15:46 UTC — 5 языков за 11 секунд, в каждой по 6 абзацев. Аналитика Apple: по 127 абзацев, 8 H2, 2 картинки и 1 таблица в `en/ru/es/de/kk/ar/zh`, одно и то же время публикации. Исходник — `ru`: в `en` встречаются транслит-slug'и `/en/analysis/read/rynok-truda-ssha-pod-mikroskopom-chto-budet-dvigat-rynki-28-sentyabrya-4`, `/en/analysis/read/kogda-traditsionnye-finansovye-rynki-budut-gotovy-k-torgovle-24-7` и категории `/en/analysis/ekonomika`, `/en/analysis/valyutnyy-rynok`.
- Артефакты перевода в старых новостях: «Robinhood has slashed 10% of the state» («штат» → state); «By using 12-kubitus and 16-kubitus codes» (кубиты); title «Microsoft and Quantinuum reduced quantum calculus…» («вычисления» → calculus).
- Теги `en` — транслит вместо перевода: «Vzlom» (взлом), «Vvp» (ВВП), «Frs» (ФРС), «Analitika», «Rynok», «Tekhnologicheskie Akcii», «Mstiteli», а также шумовой тег «210». В 47 статьях аналитики «Analitika» встречается 5 раз, «Frs» — 5, «Vvp» — 4.
- Нигде на сайте не сказано, что материалы переводятся автоматически: на Disclaimer есть только «Versions in other languages are provided solely for user convenience», и это про юридические тексты.

**Почему важно:** автоматический перевод без добавленной ценности Google относит к масштабированному контенту, а QRG — к низкокачественным признакам («factual inaccuracies», «repetitive structure»). Ошибки вроде «10% of the state» в финансовой новости бьют по Expertise.

**Рекомендация:** вычитка носителем хотя бы для `en` и всей аналитики. Словарь терминов для MT (ФРС → Fed, ВВП → GDP, штат → staff, кубит → qubit). Перевод тегов через справочник, а не транслитом. Slug'и `en` — из английского заголовка. Упомянуть процесс перевода в Editorial Policy. Старые новости с явными ошибками — исправить или снять с индексации.

### 9. [Medium] Внутренние ссылки из всех локалей ведут на русские страницы

**Что:** в 27 из 47 статей аналитики `en` — 89 внутренних ссылок, и все на `/ru/…` (на `/en/…` — 0). В новостях `en` 17 ссылок в 11 из 19 статей, все на `/ru/`. Анкоры при этом английские: «“Export Price of DRAM Chips Increased by 401% Over the Year”» → `https://theunum.io/ru/news/read/eksportnaya-tsena-mikroshem-operativnoy-pamyati-vyrosla-na-401percent-za-god`. То же в `de` и `es` версиях: `{'ru': 4}`.

**Почему важно:** англоязычный читатель попадает на русский текст, а внутренний вес уходит не на ту локаль. Для асессора это выглядит как недоделанный перевод.

**Рекомендация:** при переводе переписывать внутренние ссылки на ту же локаль (по ID материала через карту hreflang). Пересобрать уже опубликованные материалы.

### 10. [Medium] Дисклеймер есть не везде

**Что:** в 9 из 47 статей аналитики `en` нет ни блока `aside.ArticleDisclaimer`, ни текста «informational purposes / not financial advice». Это `bitcoin-after-september-surge-has-market-entered-new-phase-or-is-it-preparing`, `fed-ecb-opec-what-will-drive-markets-from-october-5-11`, `has-new-altseason-already-begun-or-has-market-broken-old-rules`, `how-silver-prices-will-behave-after-fed-rate-hike`, `kogda-traditsionnye-finansovye-rynki-budut-gotovy-k-torgovle-24-7`, `rynok-truda-ssha-pod-mikroskopom-chto-budet-dvigat-rynki-28-sentyabrya-4`, `what-will-happen-bitcoin-growth-factors-risks-three-scenarios-coming-months`, `why-bitcoin-rose-by-10percent-week-then-fell-again-2`, `why-bitcoins-price-changes-how-read-news-understand-market-reactions-2`. Две из них содержат партнёрскую ссылку (п. 1). Ещё 4 старые новости без дисклеймера.

**Рекомендация:** выводить дисклеймер шаблоном на всех `/news/read/*` и `/analysis/read/*`, а не вставлять вручную в текст.

### 11. [Medium] В meta description товаров попали служебные заметки разработчиков

**Что:** на 6 из 14 страниц `/en/commodity/*` в description — внутренние требования ТЗ:
- gold, silver: «…Provider methodology must be displayed with the quote.»
- brent-crude, wti-crude, henry-hub-natural-gas: «…The displayed contract and rollover rule must be shown with every quote.»
- ttf-natural-gas: «…Wave-2 fill via delayed Yahoo chart symbol TTF=F with source attribution.»

**Как воспроизвести:** `curl -s -H 'Accept-Language: en' https://theunum.io/en/commodity/gold | grep -o '<meta name="description"[^>]*>'`

**Почему важно:** description идёт в сниппет. Служебный текст вместо описания снижает CTR и выглядит как недоделанный сайт.

**Рекомендация:** переписать 6 description (что за инструмент, в чём котировка, что есть на странице) и проверить источник данных CMS на другие служебные поля.

### 12. [Low] Непрофильный контент под финансовым дисклеймером

**Что:** `/en/news/read/marvel-fans-have-been-speculating-seven-years-about-origin-thanos-sword-that` (рубрика «World», тег «Mstiteli») — новость о мече Таноса с дисклеймером «does not constitute financial advice».

**Почему важно:** размывает тематическую специализацию финансового сайта.

**Рекомендация:** не публиковать развлекательные новости в финансовой ленте или вынести их в раздел с `noindex`.

### 13. [Low] Пометка «edited» ничего не значит; время без часового пояса

**Что:** в 41 из 47 статей аналитики и во всех текущих новостях время правки отличается от публикации на 0–3 секунды: «11/3/2026, 05:15 PM • Evgenia Sliv (edited: 11/3/2026, 05:15 PM)». Время показано без часового пояса: `14:15:46Z` выводится как «05:15 PM», то есть UTC+3.

**Рекомендация:** показывать «Updated» только при содержательной правке (порог по времени или ручной флаг) и указывать часовой пояс (или показывать время по часовому поясу пользователя с подписью).

### 14. [Medium] Рейтинги бирж: оценки при пустых данных и неподтверждённых лицензиях

**Что:** `/en/ratings/exchanges/binance-us` — «3.4 / 10», «Regulation 1.5», «Safety 1.2», при этом «Maker / taker —», «Spot maker —», «Proof of reserves Not listed». В таблице лицензий значится «VARA · VASP · VL/24/04/001 · Verified in register: No»: страница сама не подтверждает лицензию, которую приписывает. Описание обещает «over 100 cryptocurrencies», рядом — «Listed assets: 204». `/en/ratings/exchanges/bitbaby` — рекламный текст без указания источника («demonstrating its commitment to compliance and regulatory standards»). Ссылка «Visit exchange» есть, автора и даты нет.

**Почему важно:** числовая оценка безопасности биржи — YMYL-утверждение. При пустых данных и неподтверждённых лицензиях она вводит в заблуждение.

**Рекомендация:** не показывать итоговую оценку, пока не заполнен минимум критериев. Лицензии со статусом «Verified: No» не показывать или помечать «не подтверждено». Указывать источник данных и дату. Описания писать редакцией, а не копировать с сайта биржи.

## Не проверено

- Внешний авторитет: ссылки, упоминания в СМИ, отзывы о бренде — данных нет.
- Трафик, позиции, CTR (GSC, GA4, DataForSEO недоступны).
- Сверка цифр в статьях с первоисточниками — проверены только привязки сущностей и наличие ссылок, а не сами числа.
- Точность данных брокеров и бирж (лицензии, спреды, депозиты) по реестрам регуляторов.
- Качество перевода в `ru/es/de/kk/ar/zh/ko` носителем — сравнивалась только структура и метаданные трёх статей.
- Шаблоны проверены выборочно: монеты 15 из 231, акции 3 из 20, биржи 3 из 162, брокеры 3 из 21, пары 3 из 14.
- Соответствие рекламы CFD (бонус за депозит, плечо 1:1000) требованиям регуляторов — вне компетенции, нужна юридическая проверка.
- Оригинальность изображений; подкасты, упомянутые в About; комментарии и UGC.
- Что именно индексирует Googlebot из клиентского рендеринга (подвал, таблица рейтинга, ответы FAQ) — проверено только Playwright.
