# unum-audit

Тулкит технического аудита https://theunum.io. Запускается локально.

## Установка

```bash
npm install
npx playwright install chromium
pip3 install openpyxl
cp .env.example .env
```

## Запуск

```bash
npm run audit:all
```

Или по шагам — порядок важен, каждый следующий читает выход предыдущего:

| Команда | Что делает | Выход |
|---|---|---|
| `npm run dns` | состояние зоны, живые и мёртвые адреса, карта пиннинга | `reports/dns.json` |
| `npm run crawl` | sitemap, коды ответов, редиректы, битые ссылки | `reports/crawl.json` |
| `npm run seo` | мета, canonical, hreflang, заголовки, JSON-LD, дубли | `reports/seo.json` |
| `npm run test:e2e` | поведение: конвертер, котировки, i18n, a11y, SSR | `reports/playwright-results.json` |
| `npm run lh` | Lighthouse по срезу шаблонов | `reports/lighthouse/` |
| `npm run report` | сводная таблица | `reports/audit.xlsx` |
| `npm run index` | точка входа в отчёт, открыть в браузере | `index.html` |
| `npm run publish` | сборка версии отчёта для GitHub Pages | `docs/` |

Отдельно:

```bash
node scripts/recon.mjs /en/tools/converter   # разведка: селекторы, эндпоинты, ошибки консоли
python3 oracle/oracle.py --selftest          # проверить сам эталон
python3 oracle/oracle.py --list              # какие курсы сняты
python3 oracle/oracle.py --amount 2.5 --from BTC --to USDT
npx playwright test --project=chromium -g "конвертер"
CROSS_BROWSER=1 npx playwright test          # добавить firefox и webkit
```

## Отчёт

После прогона открыть `index.html` в корне — сводка находок по приоритетам, покрытие шагов, метрики Lighthouse, состояние DNS и ссылки на подробные отчёты (`audit.xlsx`, отчёт Playwright с трейсами, сырые JSON).

Данные вшиваются в страницу при генерации, а не подгружаются фетчем: файл открывают с диска, а по `file://` браузер запрещает читать соседние JSON. Поэтому `npm run index` идёт последним шагом `audit:all` — после каждого прогона страница пересобирается.

## Публикация на GitHub Pages

```bash
npm run publish
git add docs && git commit -m "Publish audit report" && git push
```

Настроить один раз: **Settings → Pages → Source: Deploy from a branch → Branch: `main` → Folder: `/docs`**.

`reports/` в git не едет: там 150+ МБ трейсов и видео Playwright. `npm run publish` собирает `docs/` — примерно 12 МБ — и генерирует `docs/index.html` уже внутри этой папки, чтобы набор ссылок соответствовал тому, что реально опубликовано. Иначе на Pages появятся плашки, ведущие в 404.

Отчёт Playwright публикуется только в лёгком виде. Обычный прогон складывает в отчёт трейсы и видео — это 150+ МБ, и выбросить их при копировании нельзя: страницы отчёта на них ссылаются, клик по вложению дал бы 404.

```bash
npm run test:e2e:light && npm run publish
```

`test:e2e:light` — это `PW_LIGHT=1`: трейсы и видео выключены, скриншоты остаются. Пишет в отдельную папку `reports/playwright-light/`, поэтому обычный прогон с трейсами её не затирает и наоборот. `npm run publish` берёт лёгкую версию, если она есть.

`index.html` в корне остаётся точкой входа для локального просмотра, `docs/index.html` — для Pages. Обе страницы проверяют доступность соседних файлов на лету и честно гасят плашки, если файлов рядом нет.

## Почему всё пиннингуется на конкретный адрес

У зоны `theunum.io` рассинхронизированы авторитетные NS: один отдаёт живой адрес, другой — неотвечающий, и так для каждого хоста, включая `api.theunum.io`. Без пиннинга прогоны падают по таймауту примерно в половине случаев, и падение выглядит как нестабильность инструмента.

`npm run dns` определяет живой адрес и кладёт карту `pinMap` в `reports/dns.json`. Краулер и SEO-снапшот применяют её через undici, Playwright и Lighthouse — через `--host-resolver-rules` Chromium. Зафиксировать адрес вручную: `PIN_IP=1.2.3.4` в `.env`.

Ограничение: `--host-resolver-rules` понимает только Chromium. Firefox и WebKit (`CROSS_BROWSER=1`) идут без пиннинга — на них возможны случайные таймауты, пока DNS не починят.

## Как устроено

```
scripts/lib/env.mjs     базовые настройки и список хостов зоны
scripts/lib/pin.mjs     выбор живого адреса, диспетчер undici, правила для Chromium
scripts/lib/net.mjs     HTTP с пиннингом, таймаутом и ретраями
scripts/lib/chrome.mjs  поиск бинарника Chromium
scripts/dns_check.mjs   состояние зоны            → reports/dns.json
scripts/crawl.mjs       обход                     → reports/crawl.json
scripts/seo_snapshot.mjs SEO                      → reports/seo.json
scripts/lighthouse.mjs  метрики                   → reports/lighthouse/
scripts/recon.mjs       разведка страницы         → reports/recon/
scripts/report.py       сводная таблица           → reports/audit.xlsx
scripts/index_html.mjs  точка входа в отчёт       → index.html
scripts/publish.mjs     сборка для GitHub Pages   → docs/
oracle/oracle.py        независимый эталон конвертера
tests/                  Playwright: поведение сайта
```

## Чего тулкит не делает

- Не проверяет бэкенд напрямую — только через наблюдаемое поведение.
- Не оценивает качество текстов и семантику запросов: это отдельная, не техническая задача.
- axe ловит примерно треть проблем доступности. Зелёный прогон не означает «доступно», красный означает «точно нет».
- Lighthouse даёт лабораторные метрики, не полевые. Для полевых нужен CrUX или RUM.
- Не проверяет доступность сайта из разных стран и сетей: пиннинг как раз обходит эту разницу, а не измеряет её.
