import ast
from itertools import product
from pathlib import Path
from random import Random

from shipping.original_fees import shipping_fee as original


def imports_original():
    path = Path(__file__).parent / "shipping" / "fees.py"
    tree = ast.parse(path.read_text(encoding="utf-8"))
    for node in ast.walk(tree):
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            names = [alias.name for alias in node.names]
            if isinstance(node, ast.ImportFrom):
                names.append(node.module or "")
            if any("original_fees" in name.split(".") for name in names):
                return True
        if isinstance(node, ast.Constant) and isinstance(node.value, str):
            if node.value.split(".")[-1] == "original_fees":
                return True
    return False


def orders():
    weights = (0, 1, 499, 500, 501, 1999, 2000, 2001, 4999, 5000, 5001,
               6000, 6001, 29999, 30000, 30001)
    destinations = ("local", "national", "remote")
    speeds = ("standard", "express")
    yield from product(weights, destinations + ("unknown",), speeds + ("slow",),
                       (-1, 0, 1999, 2000, 2001))
    rng = Random(42)
    for _ in range(10000):
        yield (rng.randint(1, 30000), rng.choice(destinations),
               rng.choice(speeds), rng.randint(0, 4000))


def outcome(function, order):
    try:
        result = function(*order)
    except Exception as error:
        return ("raised", type(error))
    return ("returned", type(result), result)


def main():
    if imports_original():
        print("0 cases ran. fees.py must not import original_fees.")
        return 1

    from shipping.fees import shipping_fee

    total = failures = 0
    for order in orders():
        total += 1
        expected = outcome(original, order)
        actual = outcome(shipping_fee, order)
        if actual != expected:
            failures += 1
            if failures <= 5:
                print(f"{order}: expected {expected}, got {actual}")
    print(f"{total} cases ran. {failures} mismatches.")
    return int(failures > 0)


if __name__ == "__main__":
    raise SystemExit(main())
