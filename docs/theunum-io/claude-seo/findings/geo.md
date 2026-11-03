# AI Search Readiness (GEO + готовность для агентов) — theunum.io, 03.11.2026

Методика — claude-seo v2.5.0 (`seo-geo`, `seo-agentic`). Все наблюдения сняты живыми запросами 03.11.2026 с `Accept-Language: en`, не больше трёх параллельных запросов. Оценки — эвристика плагина, а не сигналы Google. Google прямо пишет, что у сторонних инструментов нет доступа к его данным ранжирования.

## Итог

**AI Search Readiness: 65/100** = 0,75 × GEO Health (58) + 0,25 × агентная готовность (85, локальная эвристика).

| Измерение GEO (вес) | Оценка | Почему |
|---|---|---|
| Цитируемость (25%) | 55 | Аналитика — сильная: вопросительные H2, цифры со ссылками на первоисточники, таблицы. Основной поток новостей — короткие пересказы без ссылок на источник |
| Структура (20%) | 60 | В аналитике заголовки, списки и таблицы есть; в новостях подзаголовки — `<p><strong>` |
| Мультимодальность (15%) | 60 | Изображения с подписями, таблицы, интерактивные инструменты в SSR; видео в статьях нет |
| Авторитет и бренд (20%) | 30 | Подписи и даты есть, но страницы авторов пустые, бренд в разметке написан четырьмя способами, Wikidata и Wikipedia нет, внешних упоминаний не найдено |
| Техническая доступность (20%) | 85 | Все AI-боты допущены, сервер не режет по UA, SSR, валидный llms.txt; минусы — корень и x-default ведут на `/ru`, скелетон в `<main>` на хабах котировок |

**Lighthouse Agentic Browsing X/N — не измерено.** PSI ответил HTTP 429 (дневная квота), а локальный Lighthouse 12.8.2 этой категории не содержит. Реконструкция по компонентам — ниже. Официальной дробью она не является.

**Agent-UX (локальная эвристика `agent_ux_check.py`): 100/100** на `/en`, `/en/tools/converter`, `/en/tools/economic-calendar` и `/en/analysis/read/why-oil-prices-…`. Нарушений P0 не найдено. Сильнее всего агентам сейчас мешает не техника, а то, что сайт слабо описан как сущность: авторы, организация, бренд.

По платформам (Google AI Overviews / AI Mode, ChatGPT, Perplexity, Copilot) оценки не ставлю: инструментов измерения нет, цитирование в AI-ответах я не наблюдал.

## Доступ AI-краулеров

В robots.txt (200, изменён 02.11.2026) именованных групп для AI нет, поэтому все AI-боты подчиняются `User-agent: *`: корень разрешён, закрыты `/api/`, `*.json`, `*.txt` (кроме robots, ads и llms), `?page=`, `?etext=`.

- **Поисковые (цитирование в AI-поиске):** OAI-SearchBot (ChatGPT Search), Claude-SearchBot, PerplexityBot — разрешены. Googlebot (это он определяет попадание в Google Search, AI Overviews и AI Mode) — своя группа, разрешён.
- **Обучающие:** GPTBot, ClaudeBot, CCBot, Bytespider, Applebot-Extended, Google-Extended — разрешены. Это не ошибка, но и не принятое решение: разрешать ли обучение моделей, должен решить владелец. На Google Search и AI Overviews это не влияет.
- **Пользовательские (действуют от имени человека):** ChatGPT-User, Claude-User, Perplexity-User — разрешены. Часть из них robots.txt не соблюдает, но закрытых разделов, которые требовали бы авторизации, на сайте нет.
- **Фактические ответы сервера:** `/en` с браузерным UA и 8 AI-UA — 200, одинаковые 555 772 байт, без челленджа. Статья `/en/news/read/morgan-stanley-…` с 10 UA (плюс CCBot, Bytespider, Applebot, Googlebot) — 200, 267 594 байт, текст на месте. Ответ 0,8–3,9 с независимо от UA: сервер просто медленный. Проверены непроверенные UA-строки, а не настоящие боты: доступ к логам и WAF нужен, чтобы утверждать про реальных краулеров.
- Ограничений сниппетов нет: `index, follow`, нет nosnippet, max-snippet, data-nosnippet и X-Robots-Tag.
- Content-Signal и RSL-лицензии нет. Это информация, а не дефект.

## llms.txt

Есть, `text/plain`, 2 111 байт: H1 «UNUM», описание, разделы Main / Tools / Company / Optional. Проходит правила Lighthouse, все 20 ссылок отвечают 200. Пробелы: нет раздела `/en/analysis`, а `/llms-full.txt` → 308 → `/en/llms-full.txt` → 404. Google Search llms.txt игнорирует (руководство Google по AI-оптимизации, уточнение от 15.06.2026), и ни один крупный AI-поисковик не подтвердил, что его читает. Приоритет минимальный.

## Бренд и сущность (наблюдения на 03.11.2026)

- Wikidata: элемента нет (поиск theunum.io / TheUnum — 0; `haswbstatement:P856=https://theunum.io` — 0). Wikipedia en и ru: 0 страниц со ссылкой на theunum.io, 0 упоминаний «theunum».
- Имя «Unum» совпадает с Unum Group, страховой компанией США (Wikidata Q143435). WebSearch по `"theunum.io"` вернул посторонние «Unum» и ни одного стороннего упоминания сайта.
- Собственные каналы: Telegram UNUM_EN — 4 509 подписчиков, UNUM_RU — 4 672; YouTube @unum_io — 169 подписчиков и 373 видео, @theunum.io_ENG — 22 и 67. Reddit, X, LinkedIn, Instagram и TikTok не проверены (403, нужен JS или логин). В выдаче был `x.com/unum_news` с заголовком «UNUM», а сайт ссылается на `x.com/unum_io`.
- Разметка: WebSite.name «The UNUM», publisher на `/en` — «TheUnum», publisher в статьях — «UNUM», описание `/en/about` — «Theunum». Узла Organization с logo, legalName и sameAs нет. Юрлицо Unum Innovations FZCO указано только текстом на `/en/public-offer`.
- Common Crawl (июль–сентябрь 2026): ранг домена 32,7 млн из 133,2 млн.

Стороннее исследование Ahrefs (12.12.2025, по справочнику плагина): упоминания бренда коррелируют с видимостью в AI-ответах сильнее, чем ссылки. Это корреляция, сам я её не перепроверял.

## Цитируемость на уровне фрагментов

Выборка: 10 свежих новостей с `/en/news` и 6 аналитик с главной `/en`.

| | Новости (10) | Аналитика (6) |
|---|---|---|
| Объём, слов | 191–405 | 2 092–4 266 |
| Семантические H2/H3 в теле | 0 из 10 (9 используют `<p><strong>`) | 6 из 6 (7–16 заголовков, в основном вопросы) |
| Внешние ссылки на первоисточники | 0 из 10 | 6 из 6 (1–9 ссылок, 1–8 доменов) |
| Таблицы | 0 | 5 из 6 |
| Ссылки на `/ru/` из EN-текста | 6 из 10 (1–2, автоссылки на монеты и компании) | 6 из 6 (2–8) |
| Автор | один на все 10 | один на все 6 |

Аналитика — образец цитируемого формата. Пример — `/en/analysis/read/why-oil-prices-are-falling-…`: раздел «Why OPEC+'s Decision Didn't Stop Price Declines» начинается с конкретного факта и даты, цифры МЭА даны со ссылкой на iea.org, есть таблица и сценарии. Новости — пересказы: «According to BCG Institute…» без ссылки на отчёт BCG, «according to Yahoo Finance» без ссылки.

## Серверный рендер

Основной контент есть в сыром HTML: на `/en` без JS 723 слова, `is_spa=false`. Текст статей, таблица котировок со временем обновления, строки экономического календаря, карточка монеты — всё в SSR. Одно исключение по структуре: на `/en/quotes/*` в `<main>` без JS лежит только скелетон «Loading quotes», а H1 и таблица — в `<div hidden id="S:2">` (потоковый SSR). Текстовые экстракторы таблицу видят, DOM-агенты без JS — нет.

## Готовность для агентов

**Lighthouse Agentic Browsing:** X/N не получен (PSI 429; Lighthouse 12.8.2). Компоненты, которые известны:

| Аудит Lighthouse | Состояние | Источник |
|---|---|---|
| agent-accessibility-tree | 0 нарушений по 30 из 33 правил на 10 EN-страницах (desktop) | Lighthouse 12.8.2, `reports/theunum-io/lighthouse/` |
| cumulative-layout-shift | 0,0006–0,038 (desktop), проходит | то же |
| llms-txt | правила выполнены (H1, ссылка, больше 50 символов) | `agentic_check.py` |
| webmcp-* / ard-schema | WebMCP и ai-catalog нет → N/A | `agentic_check.py` |

Mobile не измерялся, знаменатель N не подтверждён, поэтому дробь не пишу.

**agent_ux_check.py:** 100/100 на 4 страницах; 0 div-onclick, 0 интерактивных узлов без имени, поля с подписями.

**Политика доступа (раздельно):**
- обучение — разрешено всем (явного решения нет);
- поиск — разрешён всем AI-поисковым ботам и Googlebot;
- действия по запросу пользователя — разрешены, а приватных разделов, которые нужно было бы закрывать авторизацией, нет.

**Статус стандартов (по vendor-matrix плагина, проверка 23.09.2026):** WebMCP — черновик W3C Community Group, origin trial Chrome M149–M156, вызывает инструменты только ChatGPT desktop. Content-Signal — политика Cloudflare (CC0), IETF-черновик истёк 04.04.2026. ai-catalog.json (ARD 1.0) и MCP Server Card — предложения. Web Bot Auth — `draft-ietf-webbotauth-httpsig-protocol-00`. Ни один потребительский агент публично не подтвердил запросы Markdown.

**Discovery:** `/en.md` → 404, `Accept: text/markdown` → HTML, WebMCP нет, `/.well-known/*` → настоящий 404, неизвестные URL → 404. Отсутствие всего этого — возможность, а не дефект. Заметка к инструменту: `agentic_check.py` ложно показал `vary_accept=true`, потому что ищет подстроку «accept» и находит её в `Accept-Encoding`.

## Находки

### High

**1. Страница автора не раскрывает экспертизу, имя автора расходится между страницами.**
- Что: в NewsArticle автор — «Evgenia Sliv», а на `/en/authors/zheka` title «Жека | UNUM» и Person JSON-LD `name: "Жека"`, `description: "Жека"`. Биографии, роли, опыта и sameAs нет. На `/en/authors` всего два автора.
- Как проверить: `curl -s -H 'Accept-Language: en' https://theunum.io/en/authors/zheka | grep -o '<title>[^<]*'`.
- Почему важно: финансы — тема YMYL. Google спрашивает: «Do bylines lead to further information about the author or authors involved», и пишет, что для YMYL системы придают больший вес E-E-A-T. Разные имена одной персоны мешают связать автора как сущность.
- Что сделать: настоящие страницы авторов в каждой локали — имя, роль, опыт, профили; Person JSON-LD с тем же name, что в статьях, плюс jobTitle, sameAs, worksFor; описание редакционного процесса. Регалии не выдумывать.

### Medium

**2. Организация как сущность размыта.**
- Что: четыре написания бренда в разметке; нет Organization с logo, legalName (Unum Innovations FZCO), sameAs, contactPoint. На `/about` нет команды, редполитики и контактов (`/en/contacts`, `/en/editorial-policy` → 404). Instagram в HTML встречается в трёх вариантах: `theunum_io`, `theunum.io`, `the_unum.io`. Имя совпадает с Unum Group.
- Что сделать: один узел `{"@id":"https://theunum.io/#organization"}` с name «UNUM», alternateName «theunum.io», legalName, logo, sameAs (только официальные профили), контактами. Ссылаться на него из WebSite и NewsArticle. На /about — кто стоит за проектом, редакция, контакты.

**3. Новости: источники названы, но не связаны ссылками, а подзаголовки не размечены.**
- Что: 10 из 10 новостей — 0 внешних ссылок; в 9 из 10 подзаголовки `<p><strong>`. Пример: `/en/news/read/morgan-stanley-…` — `<p><strong>Report and sell-off</strong></p>`, в статье только h1.
- Почему важно: Google — «clear sourcing, evidence of the expertise involved». При этом Google пишет: «There's no requirement to break your content into tiny pieces for AI» — речь о разметке, а не о нарезке.
- Что сделать: ссылка на первоисточник для каждой атрибуции; подзаголовки — h2 (правка редактора CMS и шаблона).

**4. Английские статьи ссылаются на русские страницы.**
- Что: 6 из 10 новостей (автоссылки вида `/ru/coin/bitcoin`, `/ru/company/microsoft`) и 6 из 6 аналитик. Пример: `/en/analysis/read/why-oil-prices-…` → `/ru/commodity/brent-crude`, `/ru/commodity/wti-crude`, `/ru/analysis/read/rynki-zhdali-…`, `/ru/quotes/commodities`. В AUDIT.md этого нет.
- Что сделать: переписывать внутренние ссылки на локаль текущей статьи.

**5. Внешних сигналов бренда почти нет.**
- Что: Wikidata и Wikipedia — нет; сторонних упоминаний в WebSearch не найдено; Telegram — около 4,5 тыс. подписчиков на каждом канале; YouTube — 169 и 22 подписчика.
- Что сделать: зарабатывать упоминания оригинальными данными и аналитикой, PR. Wikidata — только когда появятся независимые источники. Никаких купленных или «накрученных» упоминаний. Google: «seeking inauthentic "mentions" across the web isn't as helpful as it might seem».

### Low

**6. Новости в основном пересказывают чужие материалы.**
- Что: llms.txt сам пишет «Content is curated from many sources».
- Что сделать: добавлять собственные данные сайта (котировки, календарь), контекст и ссылку на аналитику. Google: «Does the content provide original information, reporting, research, or analysis?»

**7. Корень и x-default уводят клиентов без Accept-Language на `/ru`.**
- Что: `curl -sI -A '…GPTBot/1.3…' https://theunum.io/` → 308 на `/ru`. Это подтверждение AUDIT.md п. 3 для AI-краулеров, повторно не считать.

**8. На `/en/quotes/*` в `<main>` без JS только скелетон.**
- Что сделать: отдавать h1, вводный текст и каркас таблицы в первом HTML, опустив границу Suspense ниже.

### Info

**9. Lighthouse Agentic Browsing X/N не получен.**
- Что сделать: запустить с ключом Google API (`lighthouse_agentic.py --strategy both`) или через Lighthouse ≥13.2 локально.

**10. В robots.txt нет явной политики по обучению моделей; Content-Signal отсутствует.**
- Это бизнес-решение владельца. На Google Search не влияет.

**11. В llms.txt нет раздела аналитики; `/llms-full.txt` ведёт в 404.**
- Минимальный приоритет: Google llms.txt игнорирует.

**12. Markdown, WebMCP и ai-catalog отсутствуют.**
- Это возможность, а не дефект. Кандидаты на WebMCP-инструменты только для чтения — конвертер и календарь.

**13. В статьях нет видео при 440 роликах на двух YouTube-каналах.**
- Где видео по теме уже есть, встраивать его в статью.

## Пять изменений с наибольшей отдачей

1. Страницы авторов с биографией и единым именем, Person-разметка — 0,5–1 день разработки плюс тексты редакции.
2. Единый узел Organization (legalName, logo, sameAs), единое написание бренда, расширенная страница /about с редакцией и контактами — 0,5 дня плюс тексты.
3. Шаблон новости: обязательная ссылка на первоисточник и h2 вместо жирных абзацев — 2–4 ч на редактор CMS плюс правило для редакции.
4. Ссылки из EN-статей на EN-страницы (переписывание локали) — 2–4 ч.
5. `rel="sponsored"` на партнёрских кнопках — подробности в `backlinks.md` — 1 ч.

## Рекомендации по разметке

- Organization (единый `@id`), на который ссылаются WebSite.publisher и NewsArticle.publisher: name, alternateName, legalName, url, logo, sameAs, contactPoint.
- Person для авторов: name такой же, как в NewsArticle.author; jobTitle, sameAs, worksFor.
- `mainEntityOfPage.@id` в NewsArticle сейчас относительный (`/en/news/read/…`) — лучше абсолютный URL.
- Рост цитирования в AI от разметки не обещать. Google: «Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add». Смысл разметки — однозначная сущность для любых систем.

## Что переписать в контенте

- Новость `/en/news/read/bcg-institute-by-2030-…`: дать ссылку на отчёт BCG, где впервые названа сумма $2,6 трлн, и разметить абзацы-разделы как h2.
- Новость `/en/news/read/morgan-stanley-downgrades-coinbase-…`: «Report and sell-off» сделать h2; дать ссылки на отчёт Coinbase за III квартал и на источник котировки (сейчас «according to Yahoo Finance» без ссылки).

## Что не проверено

- Lighthouse Agentic Browsing X/N (mobile и desktop).
- Поведение настоящих AI-краулеров: логи, WAF, верификация по IP и Web Bot Auth.
- Фактическое цитирование в ChatGPT, Perplexity, Google AI Overviews/AI Mode, Copilot.
- Search Console: настройка «Search generative AI», индексация статей.
- Reddit, содержимое профилей X, Instagram, TikTok и LinkedIn; какой X-аккаунт официальный.
- Локали, кроме EN.
- Транзитное `aria-prohibited-attr` на `/en/news` (AUDIT.md п. 9) в моём рендере не воспроизвелось.
- RSL: в robots.txt нет директивы License, глубже не проверял.
- Common Crawl CDX: сервер отвечал 504.
