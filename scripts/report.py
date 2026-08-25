#!/usr/bin/env python3
"""
Сводит результаты всех прогонов в одну таблицу: <REPORTS>/audit.xlsx.

Читает то, что есть, и честно помечает недостающее — отсутствие файла означает
«не проверяли», а не «проблем нет». Листы:
    Находки    — всё найденное, отсортировано по приоритету
    Страницы   — постраничный срез: код ответа, мета, заголовки
    DNS        — распределение адресов и доступность
    Lighthouse — метрики по страницам
    Покрытие   — какие шаги прогонялись, а какие нет

REPORTS — своя папка на каждый сайт (reports/<slug>/), тот же slug, что вычисляют
JS-скрипты в scripts/lib/env.mjs: хост без www, всё небуквенно-цифровое — в дефис.
"""
import json
import os
import re
from datetime import datetime, timezone
from urllib.parse import urlparse

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter


def slugify(host):
    return re.sub(r"^-+|-+$", "", re.sub(r"[^a-z0-9]+", "-", host.lower()))


_base = os.environ.get("BASE_URL", "https://theunum.io")
_host = re.sub(r"^www\.", "", urlparse(_base).hostname or "theunum.io")
SLUG = os.environ.get("SITE_SLUG") or slugify(_host)
REPORTS = os.environ.get("REPORTS_DIR") or os.path.join("reports", SLUG)
OUT = os.path.join(REPORTS, "audit.xlsx")

PRIORITY_ORDER = {"P0": 0, "P1": 1, "P2": 2, "P3": 3}
FILL = {
    "P0": PatternFill("solid", fgColor="FFC7CE"),
    "P1": PatternFill("solid", fgColor="FFEB9C"),
    "P2": PatternFill("solid", fgColor="DDEBF7"),
}
HEADER_FILL = PatternFill("solid", fgColor="44546A")
HEADER_FONT = Font(color="FFFFFF", bold=True)


ANSI = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")
CONTROL = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")


def clean(value):
    """openpyxl отказывается писать управляющие символы, а Playwright кладёт в
    сообщения ANSI-раскраску — вычищаем, иначе весь отчёт падает на одной ячейке."""
    if not isinstance(value, str):
        return value
    return CONTROL.sub("", ANSI.sub("", value)).strip()


def load(name):
    path = os.path.join(REPORTS, name)
    if not os.path.exists(path):
        return None
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, OSError):
        return None


def write_sheet(ws, headers, rows, widths=None, priority_col=None):
    ws.append(headers)
    for c in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=c)
        cell.fill = HEADER_FILL
        cell.font = HEADER_FONT
        cell.alignment = Alignment(vertical="center")
    for row in rows:
        ws.append([clean(v) for v in row])
        if priority_col is not None:
            p = str(row[priority_col - 1])
            if p in FILL:
                for c in range(1, len(headers) + 1):
                    ws.cell(row=ws.max_row, column=c).fill = FILL[p]
    for i, w in enumerate(widths or [], start=1):
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.freeze_panes = "A2"


def collect_findings(dns, crawl, seo, pw):
    out = []

    for f in (dns or {}).get("findings", []):
        out.append([f["priority"], "DNS", f["title"], f.get("detail", ""), f.get("repro", ""), f.get("why", "")])

    if crawl:
        broken = crawl.get("brokenInternal", [])
        if broken:
            in_sitemap = crawl.get("brokenInSitemap", [])
            sample = ", ".join(p["url"] for p in broken[:5])
            out.append([
                "P0", "Ссылки", f"Битые внутренние страницы: {len(broken)}",
                f"Из них заявлены в sitemap: {len(in_sitemap)}. Примеры: {sample}",
                "npm run crawl → crawl.json, поле brokenInternal",
                "Поисковик обходит sitemap и получает 404 — страницы вылетают из индекса, "
                "а пользователь по внутренней ссылке попадает в тупик.",
            ])
        redirects = crawl.get("redirects", [])
        # Первый сегмент пути — локаль только на сайтах с /{loc}/... роутингом.
        # На плоских сайтах (WordPress-слаг сразу после домена, как ctt.by) это
        # сам слаг страницы — без этой проверки обычное переименование поста
        # ложно читается как «локаль потеряла контент».
        looks_like_locale = lambda s: bool(re.fullmatch(r"[a-z]{2}(-[a-z]{2})?", s or "", re.I))
        locale_redirects = [
            r for r in redirects
            if r["url"].split("/")[3:4] != r["to"].split("/")[3:4]
            and looks_like_locale((r["url"].split("/")[3:4] or [None])[0])
            and looks_like_locale((r["to"].split("/")[3:4] or [None])[0])
        ]
        if locale_redirects:
            langs = sorted({r["url"].split("/")[3] for r in locale_redirects})
            out.append([
                "P1", "i18n", f"Локали молча уводят на другую: {', '.join(langs)}",
                f"{len(locale_redirects)} URL из {len(redirects)} редиректов меняют локаль. "
                f"Пример: {locale_redirects[0]['url']} → {locale_redirects[0]['to']}",
                "npm run crawl → crawl.json, поле redirects",
                "Локаль заявлена в sitemap, но своего контента не отдаёт. Для поисковика это "
                "дубли и ложные сигналы, для пользователя — язык, которого он не просил.",
            ])
        ext = crawl.get("brokenExternal", [])
        if ext:
            out.append([
                "P2", "Ссылки", f"Битые внешние ссылки: {len(ext)}",
                ", ".join(e["url"] for e in ext[:5]),
                "npm run crawl → crawl.json, поле brokenExternal",
                "Ссылки в никуда портят впечатление и утекающий вес ссылок.",
            ])

    for f in (seo or {}).get("findings", []):
        out.append([f["priority"], "SEO", f["rule"], f.get("detail", ""), f.get("url", ""), ""])

    if pw:
        for suite in pw.get("suites", []):
            for spec in _iter_specs(suite):
                for t in spec.get("tests", []):
                    for r in t.get("results", []):
                        if r.get("status") in ("failed", "timedOut"):
                            msg = (r.get("error", {}) or {}).get("message", "")
                            out.append([
                                "P1", "Тесты", spec.get("title", "?"),
                                msg.split("\n")[0][:300],
                                f"npx playwright test -g \"{spec.get('title', '')}\"",
                                "Проверка поведения не прошла — либо сломано на сайте, либо тест устарел; разобрать вручную.",
                            ])
                            break

    out.sort(key=lambda r: (PRIORITY_ORDER.get(r[0], 9), r[1]))
    return out


def _iter_specs(suite):
    for spec in suite.get("specs", []):
        yield spec
    for child in suite.get("suites", []):
        yield from _iter_specs(child)


def main():
    dns, crawl, seo = load("dns.json"), load("crawl.json"), load("seo.json")
    pw, lh = load("playwright-results.json"), load("lighthouse/summary.json")

    wb = Workbook()

    ws = wb.active
    ws.title = "Находки"
    findings = collect_findings(dns, crawl, seo, pw)
    write_sheet(ws, ["Приоритет", "Область", "Что", "Детали", "Как воспроизвести", "Почему важно"],
                findings, [11, 12, 40, 70, 45, 60], priority_col=1)

    ws = wb.create_sheet("Страницы")
    rows = []
    seo_by_url = {p["url"]: p for p in (seo or {}).get("pages", [])}
    for p in (crawl or {}).get("pages", []):
        s = seo_by_url.get(p["url"], {})
        rows.append([
            p["url"], p.get("status"), p.get("locale"), p.get("section"), p.get("ms"),
            (s.get("title") or p.get("title") or "")[:120], s.get("titleLength"),
            (s.get("description") or "")[:120], s.get("canonical"), s.get("lang"),
            len(s.get("hreflang", [])) if s else None,
            (s.get("headings") or {}).get("h1"), p.get("finalUrl") or "",
        ])
    write_sheet(ws, ["URL", "Код", "Локаль", "Секция", "мс", "Title", "Длина title",
                     "Description", "Canonical", "lang", "hreflang", "H1", "Редирект на"],
                rows, [70, 7, 9, 14, 8, 50, 12, 50, 50, 8, 10, 6, 50])

    ws = wb.create_sheet("DNS")
    rows = []
    for host, v in (dns or {}).get("perHost", {}).items():
        for ip in v.get("addresses", []):
            r = (dns.get("reachability") or {}).get(ip, {})
            rows.append([host, ip, "да" if r.get("tcp443") else "НЕТ", "да" if r.get("tcp80") else "нет",
                         "да" if v.get("nsDisagree") else "нет",
                         "; ".join(f"{ns}→{','.join(ips)}" for ns, ips in (v.get("perNs") or {}).items())])
    write_sheet(ws, ["Хост", "Адрес", "443 отвечает", "80 отвечает", "NS расходятся", "Ответы NS"],
                rows, [24, 18, 14, 14, 15, 70])

    ws = wb.create_sheet("Lighthouse")
    rows = [[r.get("url"), r.get("perf"), r.get("a11y"), r.get("bp"), r.get("seo"),
             r.get("LCP"), r.get("CLS"), r.get("TBT"), r.get("error", "")] for r in (lh or [])]
    write_sheet(ws, ["URL", "Perf", "A11y", "Best practices", "SEO", "LCP", "CLS", "TBT", "Ошибка"],
                rows, [60, 7, 7, 15, 7, 12, 8, 10, 40])

    ws = wb.create_sheet("Покрытие")
    steps = [
        ("DNS зоны", "dns.json", dns, "npm run dns"),
        ("Обход ссылок", "crawl.json", crawl, "npm run crawl"),
        ("SEO-снапшот", "seo.json", seo, "npm run seo"),
        ("Playwright", "playwright-results.json", pw, "npm run test:e2e"),
        ("Lighthouse", "lighthouse/summary.json", lh, "npm run lh"),
    ]
    rows = []
    for name, fname, data, cmd in steps:
        if data is None:
            rows.append([name, fname, "НЕ ПРОГОНЯЛСЯ", "", cmd])
        else:
            detail = ""
            if fname == "crawl.json":
                detail = f"страниц: {data.get('summary', {}).get('crawled')}"
            elif fname == "seo.json":
                detail = f"страниц: {data.get('analyzed')}, находок: {data.get('summary', {}).get('findings')}"
            elif fname == "lighthouse/summary.json":
                detail = f"страниц: {len(data)}"
            rows.append([name, fname, "прогнан", detail, cmd])
    write_sheet(ws, ["Шаг", "Файл", "Статус", "Детали", "Команда"], rows, [22, 28, 16, 40, 24])

    counts = {}
    for f in findings:
        counts[f[0]] = counts.get(f[0], 0) + 1
    os.makedirs(REPORTS, exist_ok=True)
    wb.save(OUT)
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    print(f"[report] → {OUT}  ({stamp})")
    print(f"[report] находок: {len(findings)}  " + "  ".join(f"{k}:{v}" for k, v in sorted(counts.items())))
    missing = [s[0] for s in steps if s[2] is None]
    if missing:
        print(f"[report] НЕ прогонялись: {', '.join(missing)} — в отчёте это помечено как «не проверяли»")


if __name__ == "__main__":
    main()
