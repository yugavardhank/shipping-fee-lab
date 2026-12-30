# Four weeks of practice

## Before week 1

Choose two comparable untested functions per developer. Match their branch
counts, input ranges and error cases. Give each developer one in week 0 and
reserve the other for week 4. Use the same time limit and access to tools.
Freeze both originals and prepare independent comparison cases before work starts.
For the week 3 comparison, record how many rounds of changes reviewers request
on similar backlog items in week 0.

| Week | Practice | Evidence to review |
| --- | --- | --- |
| 1 | Explain a function, verify two claims by hand and test its boundaries. | Each developer adds passing tests to one previously untested function. |
| 2 | Make small changes and compare outputs and exceptions after each edit. | Each developer merges one refactor with no observed change in behaviour. |
| 3 | Apply the same method to a real backlog item. | Compare review rounds requiring changes per item with similar work from week 0. Record why reviewers requested rework. |
| 4 | Write team rules for data, scope, tests and review. Repeat the baseline task on the second function without coaching. | A reviewer checks the unaided task against the written rules and scores both measures below. |

## What to count

For each developer in both weeks, record two yes/no answers.

1. **Tests first** — Did the reviewer see passing tests on the original
   function before the first implementation edit? Use the session record
   and separate commits. A final diff alone cannot establish the order.
2. **Behaviour preserved** — Did every independent comparison match the
   original return value and type or exception type?

Report the count meeting each measure and both together, out of the same
developers who completed both tasks. List missing observations separately.
Discuss mismatches and review feedback before revising the rules.
