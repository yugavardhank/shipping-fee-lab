# First hour with a coding agent

Can you simplify a shipping calculator without changing a single fee? You'll check
an agent's explanation, write tests for what the code does today, and make one
small refactor. Finish with two commits that a teammate can review separately.

**[Try the live demo](https://yugavardhank.github.io/shipping-fee-lab/)**
before you clone. Choose **500 g boundary**, run the checks, then switch on
**Introduce a boundary bug** and run them again. Which checks notice the fee
change? The demo loads Python through Pyodide and runs the repository's code
in your browser. The switch changes only the browser's working copy.

**Already cloned the project?** Run `python app.py` from the project folder
to see six shipping fees. Use `python3 app.py` if your system calls Python
`python3`. No packages are required.

For facilitators, see the [four-week programme](PROGRAM.md) and the
[build and verification notes](NOTES.md).

## Set up once

You'll need Git, Python 3.10 or newer, and a terminal. The lab uses only the
Python standard library. For the agent steps, have Node.js with npm and a
ChatGPT account with Codex access or a configured API key.

**macOS or Linux**

```sh
git clone https://github.com/yugavardhank/shipping-fee-lab.git
cd shipping-fee-lab
python3 -m venv .venv
source .venv/bin/activate
python app.py
```

**Windows PowerShell**

```powershell
git clone https://github.com/yugavardhank/shipping-fee-lab.git
cd shipping-fee-lab
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python app.py
```

Expect six orders. If Windows blocks activation, use
`.\.venv\Scripts\python.exe` in place of `python` throughout.
If `python` is missing, try `py -m venv .venv` with Python 3.10+.

**Start Codex** in a second terminal in the same project folder. Keep the
first terminal for Git and Python. Skip installation if Codex is installed.

```sh
npm install -g @openai/codex
codex login
codex
```

Follow the browser sign-in. If it fails, run `codex login status` and check
the [Codex CLI guide](https://developers.openai.com/codex/cli/).
Codex can read files, edit them and run commands in the folder you opened.
Paste one quoted prompt at a time into Codex and wait for its response.
Run command blocks in your own terminal. If Git opens a scrolling view,
press `q` to return to the prompt.
Review proposed edits before accepting them. Never put secrets, credentials
or customer data into an agent. Use the fictional orders here.

## The hour

### 1. Establish a baseline (0–5 min)

```sh
git status --short
python app.py
python -m unittest
python check.py
```

Expect a clean working tree, fees of 40, 140, 160, 210, 130 and 0 rupees,
two passing tests and `10960 cases ran. 0 mismatches.`
If you see zero tests or a missing file, check that your terminal is in
`shipping-fee-lab` beside `app.py`. Resolve any baseline failure before editing.

### 2. Check the explanation (5–15 min)

> Read shipping/fees.py. Explain shipping_fee in plain language without
> editing files. Point to the branches that decide the first and third
> examples in app.py. List any assumptions separately.

Read those branches yourself. At 500 g, the first order costs 40.
For the third, add 70 for weight, 30 for destination and 60 for speed.
Does the explanation give 160? If it disagrees, ask the agent to trace
the exact comparisons in order. Use the source to settle the question.

### 3. Capture today's behaviour (15–30 min)

> Edit only tests/test_fees.py. Keep the starter tests. Add unittest cases
> for the current fees just below, at and above each cutoff, the next
> started kilogram, combinations of destination and speed, and invalid inputs.
> Use explicit expected values. Explain each expected result. Flag surprises
> without changing the calculator or importing the frozen implementation.

```sh
git diff
python -m unittest
```

Expect more than two passing tests and changes only in the test file.
Look for 5000, 5001, 6000 and 6001 g. Check the lowest and highest allowed
weights as well. Do invalid cases assert the exception type? If a test fails,
trace the original code before correcting the expectation. Never edit
`shipping/original_fees.py` or `check.py`.

### 4. Commit the tests (30–35 min)

```sh
git add tests/test_fees.py
git diff --cached
git commit -m "Capture current shipping fees and errors"
git status --short
```

Expect a test-only commit and a clean working tree. If the staged diff
includes another file, run `git restore --staged -- path/to/file` with
its actual path before committing. This keeps the edits on disk.
If Git asks who you are, set your name and an approved commit email in this
clone with `git config user.name "Your Name"` and
`git config user.email "you@example.com"`. Replace both examples, then retry.

### 5. Challenge the plan (35–50 min)

> Plan a small simplification of shipping/fees.py. Do not edit yet.
> What could change by accident? Which tests protect each step?

Expect a short plan tied to specific tests. Challenge its scope.

> Which step can we drop? Keep the signature and exception types.
> Avoid new dependencies. Show me the smallest useful step and wait.

If the plan still feels too broad, give Codex a concrete limit.

> Limit the plan to flattening the nested weight checks into a single
> if/elif chain. Leave destination, speed and order value alone. Wait for review.

Once you understand the proposed change, approve one step.

> Apply only that step in shipping/fees.py. Preserve every fee and error.
> Never import original_fees. Stop for review.

```sh
python -m unittest
python check.py
git diff
```

Expect the same results and a smaller or clearer branch. If a check fails,
use the first failing order to trace the change. To discard unwanted
unstaged edits to the calculator, inspect the diff first, then run
`git restore -- shipping/fees.py`. This discards all unstaged work in that file.
Repeat one step at a time while time permits.

### 6. Review and commit (50–60 min)

```sh
python -m unittest
python check.py
git diff --check
git diff
```

Expect passing tests, zero mismatches and only the intended changes to
`shipping/fees.py`. The comparison samples inputs and cannot prove equivalence.
If anything changed unexpectedly, stop and revisit step 5.

Raise this question in review before changing policy. **Should a remote order
still pay an area fee when it qualifies for free standard shipping?**

```sh
git add shipping/fees.py
git diff --cached
git commit -m "Simplify shipping fees while preserving behaviour"
git log -2 --oneline
```

Expect the refactor above the tests. To undo a committed refactor on a
clean branch, verify the latest commit first and use `git revert HEAD`.
See [the four-week programme](PROGRAM.md) for the next exercise.
