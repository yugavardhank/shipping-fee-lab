"""Bridge between the static demo and the exercise, run in Pyodide."""
from contextlib import redirect_stdout
import io
import json
from pathlib import Path
import unittest

import check
from shipping import fees

original = Path("shipping/original_fees.py").read_text()
working = Path("shipping/fees.py").read_text()
changed = working.replace("weight_g <= 500:", "weight_g < 500:", 1)
normal_fee = fees.shipping_fee
namespace = {}
exec(compile(changed, "boundary_demo.py", "exec"), namespace)
changed_fee = namespace["shipping_fee"]


def sources():
    return json.dumps([original, working, changed])


def calculate(bug, weight, destination, speed, value):
    fee = changed_fee if bug else normal_fee
    order = (int(weight), destination, speed, int(value))
    try:
        total = fee(*order)
    except ValueError:
        return json.dumps(None)
    base = fee(order[0], "local", "standard", 0)
    area = fee(order[0], destination, "standard", 0) - base
    extra = fee(order[0], destination, speed, 0) - base - area
    return json.dumps([total, base, area, extra, total - base - area - extra])


def verify(bug):
    # Load the starter suite afresh so its direct function import sees this version.
    fees.shipping_fee = changed_fee if bug else normal_fee
    try:
        suite = {}
        exec(compile(Path("tests/test_fees.py").read_text(), "test_fees.py", "exec"), suite)
        tests = unittest.defaultTestLoader.loadTestsFromTestCase(suite["ShippingTests"])
        report = io.StringIO()
        result = unittest.TextTestRunner(stream=report, verbosity=2).run(tests)
        with redirect_stdout(report):
            status = check.main()
        return json.dumps(dict(count=result.testsRun, passed=result.wasSuccessful(),
                               matches=status == 0, log=report.getvalue()))
    finally:
        fees.shipping_fee = normal_fee
