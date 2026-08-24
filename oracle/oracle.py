#!/usr/bin/env python3
"""
Независимый эталон крипто-конвертера.

Считает намеренно другой реализацией, чем фронт: Decimal с точностью 40 знаков
и ROUND_HALF_UP вместо двоичной плавающей точки. Курсы берутся из перехваченного
сетевого ответа (captured-rates.json), а не переписываются с экрана —
иначе баг подтвердит сам себя.

Специфичен для theunum.io — привязан к его крипто-конвертеру. Путь к файлу
курсов — через RATES_PATH (тесты в tests/sites/theunum-io/converter.spec.ts
передают его явно), по умолчанию reports/theunum-io/captured-rates.json.

Формат captured-rates.json:
    {"capturedAt": "...", "source": "<url>",
     "rates": {"BTC": "77327", "ETH": "2422.91", ...}}
Курс — цена одной единицы в USD.

Использование:
    RATES_PATH=reports/theunum-io/captured-rates.json python3 oracle/oracle.py --selftest
    python3 oracle/oracle.py --list
    python3 oracle/oracle.py --amount 1.5 --from BTC --to USDT
    python3 oracle/oracle.py --amount 1.5 --from BTC --to USDT --json
"""
import argparse
import json
import os
import sys
from decimal import Decimal, getcontext, ROUND_HALF_UP, InvalidOperation

getcontext().prec = 40
RATES_PATH = os.environ.get("RATES_PATH", "reports/theunum-io/captured-rates.json")


def load_rates(path=RATES_PATH):
    if not os.path.exists(path):
        raise SystemExit(
            f"нет {path} — сперва снять курсы: npx playwright test converter --grep разведка"
        )
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    rates = {}
    for code, value in data["rates"].items():
        try:
            d = Decimal(str(value))
        except InvalidOperation:
            continue
        if d > 0:
            rates[code.upper()] = d
    if not rates:
        raise SystemExit(f"{path}: не нашлось ни одного пригодного курса")
    return rates, data.get("capturedAt"), data.get("source")


def convert(amount, src, dst, rates):
    """Кросс-курс через USD. Оба курса — цена единицы в USD."""
    src, dst = src.upper(), dst.upper()
    if src not in rates:
        raise KeyError(f"нет курса для {src}")
    if dst not in rates:
        raise KeyError(f"нет курса для {dst}")
    return Decimal(str(amount)) * rates[src] / rates[dst]


def quantize(value, places):
    exp = Decimal(1).scaleb(-places)
    return value.quantize(exp, rounding=ROUND_HALF_UP)


def rel_error(a, b):
    a, b = Decimal(str(a)), Decimal(str(b))
    if a == b:
        return Decimal(0)
    scale = max(abs(a), abs(b))
    return abs(a - b) / scale if scale else Decimal(0)


def selftest():
    """Инварианты проверяются на синтетических курсах — сам оракул тоже может врать."""
    rates = {"BTC": Decimal("70000"), "ETH": Decimal("2500"), "USDT": Decimal("1")}
    tol = Decimal("1e-30")
    checks = []

    def check(name, ok, detail=""):
        checks.append((name, ok, detail))

    # identity
    v = convert(1, "BTC", "BTC", rates)
    check("identity", v == Decimal(1), f"1 BTC → BTC = {v}")

    # roundtrip
    there = convert("3.5", "BTC", "ETH", rates)
    back = convert(there, "ETH", "BTC", rates)
    check("roundtrip", rel_error(back, "3.5") < tol, f"3.5 → ETH → BTC = {back}")

    # линейность
    one = convert(1, "BTC", "USDT", rates)
    seven = convert(7, "BTC", "USDT", rates)
    check("linearity", rel_error(seven, one * 7) < tol, f"7× = {seven}, 7·1× = {one * 7}")

    # монотонность
    check("monotonicity", convert(2, "BTC", "ETH", rates) > convert(1, "BTC", "ETH", rates))

    # кросс-курс через третью валюту
    direct = convert(1, "BTC", "ETH", rates)
    via = convert(convert(1, "BTC", "USDT", rates), "USDT", "ETH", rates)
    check("cross-rate", rel_error(direct, via) < tol, f"прямо {direct}, через USDT {via}")

    # ноль и очень малые суммы
    check("zero", convert(0, "BTC", "ETH", rates) == 0)
    check("satoshi", convert("0.00000001", "BTC", "USDT", rates) == Decimal("0.0007"))

    # округление половины вверх, а не к чётному
    check("round-half-up", quantize(Decimal("2.345"), 2) == Decimal("2.35"),
          f"2.345 → {quantize(Decimal('2.345'), 2)}")
    check("round-half-up-neg", quantize(Decimal("0.125"), 2) == Decimal("0.13"))

    failed = [c for c in checks if not c[1]]
    for name, ok, detail in checks:
        print(f"  {'ok  ' if ok else 'FAIL'} {name}{('  — ' + detail) if detail and not ok else ''}")
    print(f"\n{len(checks) - len(failed)}/{len(checks)} инвариантов выполнено")
    return 1 if failed else 0


def main():
    ap = argparse.ArgumentParser(description="Эталон крипто-конвертера")
    ap.add_argument("--amount", default="1")
    ap.add_argument("--from", dest="src")
    ap.add_argument("--to", dest="dst")
    ap.add_argument("--places", type=int, default=None, help="округлить результат до N знаков")
    ap.add_argument("--list", action="store_true", help="какие коды доступны")
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    if args.selftest:
        sys.exit(selftest())

    rates, captured_at, source = load_rates()

    if args.list:
        print(f"курсы сняты {captured_at} из {source}")
        for code in sorted(rates):
            print(f"  {code:8} {rates[code]}")
        return

    if not args.src or not args.dst:
        ap.error("нужны --from и --to")

    value = convert(args.amount, args.src, args.dst, rates)
    if args.places is not None:
        value = quantize(value, args.places)

    if args.json:
        print(json.dumps({
            "amount": str(args.amount), "from": args.src.upper(), "to": args.dst.upper(),
            "result": str(value), "capturedAt": captured_at, "source": source,
        }))
    else:
        print(value)


if __name__ == "__main__":
    main()
