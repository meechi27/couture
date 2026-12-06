---
name: my-test
description: TEST writes unit or integration tests for a target (a step in the steps file, or a named file, function, class or feature), runs them, and reports results with a likely cause for each failure, following a fixed process and a list of test patterns to avoid. Use when the user invokes TEST, says "test step N" or "test the X module", or wants tests written and run at any time. Manual skill, only run when the user asks for it.
---

# TEST

**Purpose:** write tests for a target and run them.
**Use when:** any time, on anything. Right after BUILD, or whenever the user wants.

The user is the one choosing when to run skills. Do your job, then stop. Do not suggest or start another skill.

## Inputs

- **The target**, either:
  - a step in the steps `.md` file (for example "test step 4", default file `my-skills/to-implement/steps.md`), meaning test what that step built, or
  - something named directly: a file, function, class or feature.
- **The test type:** unit (one function or class in isolation) or integration (several parts working together, for example an API with its database). The user chooses per target. If they did not say, ask which (one question). End-to-end tests are out of scope.

## Rules

- **Never fix anything.** If a test fails, leave both the tests and the code as they are. Only report and diagnose.
- **Never tick steps** in the steps file. Only BUILD ticks, and only after the user confirms.
- **Diagnosis is quick.** Give the likely cause from the failure and the code involved. Deep investigation (tracing, reproducing, narrowing down) is outside this skill.
- **No new dependencies without asking.** See the framework step below.

## Process (run in this order every time)

1. **Read the target.** For a step, read its spec in the steps file and the code it built. For a named target, read the code.
2. **Confirm the test type.** Unit or integration, as above.
3. **Read the patterns.** Read `references/patterns.md` in full before writing any test.
4. **Find the framework and environment.** Use the project's existing test framework and check what environment it runs in (for example Node-only vs `jsdom`/Testing Library) so you know what can be tested natively. If there is no test framework, suggest the best one for this case with a short reason, and wait for the user's decision before adding anything using a minimal, visually clear confirmation block with symbol art and emojis:
   ```text
   ╭─ 🧪 Test Framework Needed ────────────
   │ 📦 Install <framework>? (<short reason>) — yes / no
   ╰───────────────────────────────────────
   ```
5. **Read the project.** Read `my-skills/map.md` first (its conventions section can point to test locations and the framework, while you still check the real environment yourself), then open only the files you need. The map is a pointer, never the final word—if what you find in the real code disagrees with the map, trust the code. If `my-skills/map.md` is missing or does not match the code, fall back to searching the project yourself and say so in your report (never rebuild the map yourself). Look at existing tests, where they live, how they are named and structured, and match them.
6. **Write the tests,** following the patterns.
7. **Check the patterns.** After writing, go through every pattern in `references/patterns.md` against the tests you wrote and fix any violation before running.
8. **Run the tests.** Run the targeted/new tests and the full project test suite to catch regressions.
9. **Report.** Briefly state what each tested unit does, what was tested, and what passed or failed (with exact counts). For each failure give expected versus got, plus the likely cause. Note any behaviors that could not be covered in the current test environment, and mention that the pattern check was done along with anything you fixed or could not avoid. Then stop.
