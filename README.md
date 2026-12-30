# First hour with a coding agent

Simplify the shipping calculation without changing any fees. Use Python 3.8+
from this folder. No packages or setup are needed.

```sh
python app.py
python -m unittest
python check.py
```

The app prints five sample orders. The two starter tests leave most rules
uncovered. The checker compares 990 orders with a frozen copy of the original.
It samples each threshold and its immediate neighbours across every destination
and speed. Passing the check only establishes agreement on those inputs.

## Your first change

1. Ask the agent to explain `shipping_fee` in `shipping.py` without editing it.
   Trace the last two sample orders by hand. What explains the difference?
2. Ask for tests in `test_shipping.py` that capture today's fees. Review the
   expected amounts yourself. Keep `shipping.py` unchanged until the tests pass.
3. Find every weight and value cutoff. Check one unit below, exactly at and
   one unit above each cutoff. Which cases are missing from the tests?
4. Ask for one small simplification at a time. Run both checks after each edit.
   Preserve any surprising rule and write a question for the product owner.
5. Review `git diff`, then stage and commit the tests and simplified function.

Leave `frozen_shipping.py` and `check.py` unchanged throughout.

## Order format

The exercise assumes valid input. Each order has a positive integer weight
in grams (`weight_g`), a nonnegative whole-rupee value (`value_rs`),
a `destination` of `local`, `national` or `remote`, and a `speed` of
`standard` or `express`. The result is a whole number of rupees.
