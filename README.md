# site-audit

Тулкит технического аудита произвольного сайта. Запускается локально, отчёты по каждому сайту — в своей папке.

## Установка

```bash
npm install
npx playwright install chromium
pip3 install openpyxl
cp .env.example .env
```

## Запуск

```bash
npm run audit -- example.com
```

Пишет полный набор отчётов в `reports/example-com/` — самодостаточную папку с `index.html` внутри. Слаг папки — хост без `www` и с заменой всего небуквенно-цифрового на дефис (`theunum.io` → `theunum-io`). Второй прогон другого сайта не трогает первый: у каждого своя папка.

Пропустить Playwright (самый долгий шаг): `npm run audit -- example.com --skip-e2e`.

Открыть точку входа: `reports/index.html` — список всех сайтов, по которым есть отчёт; клик по имени сайта ведёт в `reports/<slug>/index.html` с подробностями.

### По шагам

Внутри `npm run audit` — это просто цепочка шагов, каждый читает выход предыдущего. Можно вызывать их отдельно (например, чтобы перепрогнать один шаг без остальных) — тогда сайт задаётся через `BASE_URL`:

```bash
BASE_URL=https://example.com npm run dns
BASE_URL=https://example.com npm run crawl
BASE_URL=https://example.com npm run seo
BASE_URL=https://example.com npm run lh
BASE_URL=https://example.com npm run report
BASE_URL=https://example.com npm run index
```

| Команда | Что делает | Выход |
|---|---|---|
| `npm run dns` | состояние зоны, живые и мёртвые адреса, карта пиннинга | `dns.json` |
| `npm run crawl` | sitemap, коды ответов, редиректы, битые ссылки | `crawl.json` |
| `npm run seo` | мета, canonical, hreflang, заголовки, JSON-LD, дубли | `seo.json` |
| `npm run test:e2e` | универсальный smoke+a11y, плюс глубинные тесты theunum.io | `playwright-results.json` |
| `npm run lh` | Lighthouse по срезу шаблонов | `lighthouse/` |
| `npm run report` | сводная таблица | `audit.xlsx` |
| `npm run index` | точка входа в отчёт по сайту + список сайтов | `index.html` |
| `npm run publish` | сборка версии отчёта для GitHub Pages | `docs/` |

Без `BASE_URL` всё по умолчанию целится в `https://theunum.io` (исторический сайт этого тулкита) — так работали `npm run dns` и т.п. изначально, это осталось для обратной совместимости с `npm run audit:all`.

Отдельно:

```bash
BASE_URL=https://example.com node scripts/recon.mjs /some/path   # разведка: селекторы, эндпоинты, ошибки консоли
python3 oracle/oracle.py --selftest          # проверить эталон конвертера (специфичен для theunum.io)
npx playwright test tests/generic --project=chromium -g "смоук"
CROSS_BROWSER=1 npx playwright test tests/generic          # добавить firefox и webkit
```

## Playwright: универсальные тесты vs профиль сайта

- **`tests/generic/`** — работает для любого сайта: smoke (страница открывается, есть title и H1, нет ошибок консоли, 404 отдаётся кодом) и a11y (axe, WCAG A/AA). Список проверяемых страниц не зашит — берётся из свежего `crawl.json` (по одной на секцию), без него проверяется только корень.
- **`tests/sites/<slug>/`** — глубинные, специфичные для конкретного сайта тесты: свои роуты, локали, CSS-селекторы, бизнес-логика (например `tests/sites/theunum-io/` — крипто-конвертер с независимым эталоном, i18n, котировки). Такие тесты не пишутся сами — их добавляют вручную после разведки (`scripts/recon.mjs`), когда решают углубиться в конкретный сайт.

`npm run audit -- <домен>` всегда прогоняет `tests/generic/`; `tests/sites/<slug>/` — только если такая папка для этого сайта существует.

## Отчёт

`reports/<slug>/index.html` — сводка находок по приоритетам, покрытие шагов, метрики Lighthouse, состояние DNS и ссылки на подробные отчёты (`audit.xlsx`, отчёт Playwright с трейсами, сырые JSON) — всё лежит рядом, плоско, в той же папке. `reports/index.html` — на уровень выше — список всех аудированных сайтов.

Данные вшиваются в страницу при генерации, а не подгружаются фетчем: файл открывают с диска, а по `file://` браузер запрещает читать соседние JSON. Поэтому `index` — последний шаг `npm run audit`.

## Публикация на GitHub Pages

```bash
npm run publish
git add docs && git commit -m "Publish audit report" && git push
```

Настроить один раз: **Settings → Pages → Source: Deploy from a branch → Branch: `main` → Folder: `/docs`**.

`reports/` в git не едет: там 150+ МБ трейсов и видео Playwright на сайт. `npm run publish` собирает `docs/<slug>/` — версию отчёта текущего сайта (тот, на который указывает `BASE_URL`/предыдущий `npm run audit`) без тяжёлых вложений — и пересобирает `docs/index.html`, список уже опубликованных сайтов. Структура `docs/<slug>/` зеркальна `reports/<slug>/`: те же имена файлов, никакой вложенной `reports/`-папки внутри — только полезный минимум для конкретно этого сайта.

Отчёт Playwright публикуется только в лёгком виде. Обычный прогон складывает в отчёт трейсы и видео — это может быть 100+ МБ, и выбросить их при копировании нельзя: страницы отчёта на них ссылаются, клик по вложению дал бы 404.

```bash
npm run test:e2e:light && npm run publish
```

`test:e2e:light` — это `PW_LIGHT=1`: трейсы и видео выключены, скриншоты остаются. Пишет в `reports/<slug>/playwright-light/`, поэтому обычный прогон с трейсами её не затирает и наоборот. `npm run publish` берёт лёгкую версию, если она есть.

Обе точки входа — `reports/<slug>/index.html` (локально) и `docs/<slug>/index.html` (Pages) — проверяют доступность соседних файлов на лету и честно гасят плашки, если файлов рядом нет.

## Почему всё может пиннинговаться на конкретный адрес

Некоторые сайты (например, `theunum.io`, для которого этот тулкит изначально писался) держат рассинхронизированные авторитетные NS: один отдаёт живой адрес, другой — неотвечающий, и так для каждого хоста, включая `api.<домен>`. Без пиннинга прогоны тогда падают по таймауту примерно в половине случаев, и падение выглядит как нестабильность инструмента, а не находка.

`npm run dns` определяет живой адрес и кладёт карту `pinMap` в `<REPORTS>/dns.json`. Краулер и SEO-снапшот применяют её через undici, Playwright и Lighthouse — через `--host-resolver-rules` Chromium. Для большинства сайтов расщепления не будет, и пиннинг просто подтвердит единственный адрес — механизм безвреден и не требует включения/выключения вручную. Зафиксировать адрес вручную: `PIN_IP=1.2.3.4` в `.env`.

Ограничение: `--host-resolver-rules` понимает только Chromium. Firefox и WebKit (`CROSS_BROWSER=1`) идут без пиннинга — на них возможны случайные таймауты, если у сайта есть расщепление.

## Как устроено

```
scripts/lib/env.mjs      базовые настройки, SLUG и REPORTS для текущего сайта
scripts/lib/pin.mjs      выбор живого адреса, диспетчер undici, правила для Chromium
scripts/lib/net.mjs      HTTP с пиннингом, таймаутом и ретраями
scripts/lib/chrome.mjs   поиск бинарника Chromium
scripts/audit.mjs        оркестратор полного цикла        → npm run audit -- <домен>
scripts/dns_check.mjs    состояние зоны                    → <REPORTS>/dns.json
scripts/crawl.mjs        обход                              → <REPORTS>/crawl.json
scripts/seo_snapshot.mjs SEO                                → <REPORTS>/seo.json
scripts/lighthouse.mjs   метрики                            → <REPORTS>/lighthouse/
scripts/recon.mjs        разведка страницы                  → <REPORTS>/recon/
scripts/report.py        сводная таблица                    → <REPORTS>/audit.xlsx
scripts/index_html.mjs   точка входа в отчёт по сайту       → <REPORTS>/index.html
scripts/site_picker.mjs  список всех сайтов                 → reports/index.html, docs/index.html
scripts/publish.mjs      сборка для GitHub Pages            → docs/<slug>/
oracle/oracle.py         независимый эталон конвертера (theunum.io)
tests/generic/           Playwright: универсальные проверки для любого сайта
tests/sites/theunum-io/  Playwright: глубинный профиль theunum.io
```

## Чего тулкит не делает

- Не проверяет бэкенд напрямую — только через наблюдаемое поведение.
- Не оценивает качество текстов и семантику запросов: это отдельная, не техническая задача.
- axe ловит примерно треть проблем доступности. Зелёный прогон не означает «доступно», красный означает «точно нет».
- Lighthouse даёт лабораторные метрики, не полевые. Для полевых нужен CrUX или RUM.
- Не проверяет доступность сайта из разных стран и сетей: пиннинг как раз обходит эту разницу, а не измеряет её.
- Для произвольного сайта не проверяет функциональность (конвертеры, формы, оформление заказа) — это требует ручной разведки (`scripts/recon.mjs`) и написанных под конкретный сайт тестов в `tests/sites/<slug>/`.
