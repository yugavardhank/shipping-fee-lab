# Build notes

## Prompts used

I used Codex to build and check the lab. These are the five prompts in brief.

1. Plan the smallest standard-library exercise and identify assumptions and risks.
2. Challenge the plan, then build a deliberately messy shipping function, a frozen copy and six examples.
3. Add two ordinary tests and a deterministic comparison. Break a boundary, check the failure and restore it.
4. Write a one-hour tutorial for a first-time agent user and a four-week programme.
5. Add CI, time a fresh clone, check the release history and record the results.

## Changes to the plan

The initial exercise used an order dictionary and illustrative fees. The follow-up
guide specified four arguments, exact rates and a package layout. It replaced the
earlier baseline. The learner still owns the additional tests and the refactor.
I checked the finished lab against the take-home brief when it arrived.

## What went wrong

The Windows Python launcher could not find an interpreter in the build environment.
The tutorial now uses the working python command first. The previous local Git
history included a personal email address. The release uses a separate history
with a GitHub no-reply address.

## Checks performed

- The first three example fees matched the hand calculations of 40, 140 and 160 rupees.
- Both starter tests passed. The checker compared 960 fixed cases and 10,000
  seeded cases, including exception types.
- Changing the 500 g comparison from inclusive to exclusive caused 14 mismatches
  and exit code 1. A direct import of the frozen module also failed. After restoring
  the file, both copies matched byte for byte and the checker found zero differences.
- A separate calculation checked all 30,000 valid weights at order values of
  1,999 and 2,000 for each destination and speed, including rejected combinations.
- A fresh local Windows clone through environment creation, examples, tests and
  comparison took 18.3 seconds with Python 3.11.9. This excludes agent setup.
- The same setup from the public repository took 17.8 seconds. In a separate
  practice clone, I committed three more tests before simplifying the weight
  checks. All five tests passed and all 10,960 comparisons matched. The public
  exercise keeps the two starter tests so learners can make that change themselves.
- Reviewed tracked files and Git history for personal data, credential patterns
  and the private brief. The brief is ignored.

## One thing I would change

I’d ask a developer who has never used a coding agent to try the tutorial
with a fresh clone and an hour to spare. I’d watch without coaching and
note where they hesitate, especially when deciding whether to accept an
edit. Can they spot a missing boundary case and commit the tests before
letting the agent change the function?

At the end, I’d ask them to show me what convinced them the fees stayed
the same. I’d rewrite the first step where they needed help and try it
again with another beginner.
