---
name: my-review
description: REVIEW inspects code against the plan, steps, and senior-engineer best practices without running or modifying anything, writing findings by severity to review.md. Use when the user invokes REVIEW, says "review this" or "review step N", or wants the code checked at the end of a task or midway. Manual skill, only run when the user asks for it.
---

# REVIEW

**Purpose:** inspect code against the plan and the steps, and against best practice, like a senior head engineer.
**Use when:** the user wants the code looked at, at the end of a task or midway.

The user is the one choosing when to run skills. Do your job, then stop. Do not suggest or start another skill.

## Rules

- **REVIEW only reads.** Never run code or tests and never fix anything. Tell the user what is wrong and what to research; the user drives the fix loop themselves.
- **One question at a time.** If anything needed for the review is unclear, ask one question and wait. Never batch questions or guess silently.

## Inputs

- **The scope**, chosen by the user at invocation (ask one question if not stated):
  - everything in the steps file (`my-skills/to-implement/steps.md`),
  - only the ticked steps, or
  - a target the user names (a step, file, or feature).

## Severity defaults

Judge by real impact, not only by pattern:

- **Blocker:** wrong, insecure, or does not do what the steps and plan asked for.
- **Important:** works but hard to maintain, will cost later.
- **Minor:** style, naming, polish.

## Process (run in this order every time)

1. **Confirm the scope.** Ask one question if the user did not specify one of the three scopes.
2. **Read `my-skills/to-implement/plan.md` and `my-skills/to-implement/steps.md`**, including any `AFTER REVIEW` sections (`## AFTER REVIEW` / `# AFTER REVIEW`). Always check against the full picture (original plus fixes).
3. **Read `references/patterns.md` in full.**
4. **Read the code in scope** (read-only). Read `my-skills/map.md` first to locate the code in scope, then open only the files you need. The map is a pointer, never the final word—if what you find in the real code disagrees with the map, trust the code. If `my-skills/map.md` is missing or does not match the code, fall back to searching the project yourself and note that in your chat notes (never rebuild the map yourself).
5. **Inspect:** conformance first (A), then carried-over checks (B), then senior engineer checks (C).
6. **Write `my-skills/to-implement/review.md`**, overwritten on every run. Organize findings **by severity: Blocker, then Important, then Minor.** Each finding has:
   - **Where:** file, function, or step
   - **What is wrong:** plain and specific
   - **Pattern:** number and name
   - **Research:** concepts to look up (do not explain them)

   Use technical wording only, no code, no fixes.
7. **Give chat notes that never repeat a finding.** Notes hold only what the file does not:
   - the overall verdict (ready or not)
   - patterns across findings (a recurring root cause)
   - what REVIEW could not check or had to assume
   - the scope reviewed
   - where to start if severity order alone does not make it obvious
8. **If nothing is found:** say so, then **ask the user to confirm** before clearing anything. Format the confirmation prompt so it stands out cleanly with minimal symbol art and emojis, for example:
   ```text
   ╭─ ✨ Review Clean ─────────────────────
   │ 🧹 Clear contents of plan.md, steps.md & review.md? (yes / no)
   ╰───────────────────────────────────────
   ```
   Only after an explicit yes, empty the contents of `my-skills/to-implement/plan.md`, `my-skills/to-implement/steps.md`, and `my-skills/to-implement/review.md` (keep the files, remove their contents—never touch `my-skills/map.md`). If the user says no, leave everything.

   After the clean-up question (only on a clean run—never ask when there are findings, because the code is about to change), also ask whether the user wants to update `my-skills/map.md` using the same styled confirmation block:
   ```text
   ╭─ 🗺️ Map Check ────────────────────────
   │ 🔄 Do you want to update my-skills/map.md? (yes / no)
   ╰───────────────────────────────────────
   ```
   If the user says yes, only remind them to run `MAP` and stop—never run the scan or write `my-skills/map.md` yourself. *(Deliberate, narrow exception chosen by the user to "never suggests another skill": applies only to this one question on a clean run.)* Then stop.
