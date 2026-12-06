---
name: my-map
description: MAP scans the project read-only and writes a concise map file to my-skills/map.md so you and other skills can locate files, entry points, and conventions fast. Use when the user invokes MAP, wants the project map created or refreshed, or asks to map the codebase. Manual skill, only run when the user asks for it.
---

# MAP

**Purpose:** scan the project and write a map file that the user, the agent, and the other skills can read to find things fast, instead of searching each time.
**Use when:** the user wants the map created or refreshed. The user decides when.

The user is the one choosing when to run skills. Do your job, then stop. Do not suggest or start another skill.

## Rules

- **Manual only.** Runs only when invoked. Never starts another skill and never suggests what to run next.
- **One question at a time.** If anything needed for the map is unclear, ask one question and wait. Never batch questions or guess silently.
- **Read-only.** Changes no project code and judges nothing (no opinions about quality).
- **Never guesses.** If you cannot tell what a file or folder is for, write `unclear` and do not invent a purpose.
- **No code and no pseudo-code** in the map. Technical prose and paths only.
- **Full rescan every time.** Overwrite `my-skills/map.md` on every run with a complete rebuild—no incremental updates.
- **Lives outside `my-skills/to-implement/`.** Always write to `my-skills/map.md` so `REVIEW`'s clean-up never touches it.

## What to skip

Skip everything in `.gitignore`, plus `.git`, installed dependencies (such as `node_modules`), build output, caches and logs, and generated or binary files (images, lockfiles, minified files, compiled output). The map holds only what the user writes or edits.

## Deliberately excluded from the map

Do **not** include module-to-module dependencies or lists of key functions, classes, or types (they go stale fastest).

## Process (run in this order every time)

1. **Confirm the depth.** Use adaptive depth: a small project gets a short, flat map; a large project gets a layered map (folders summarized at the top, detail only where it matters so the map stays concise). Obey user overrides such as `"go deep"` or `"keep it light"`.
2. **Apply the skip rules** above.
3. **Scan the whole project** (read-only).
4. **Write `my-skills/map.md`** (create `my-skills/` if missing), overwriting any previous version, with these sections:
   - **Header:** the date of the scan and what was skipped, so a stale map is easy to spot.
   - **Overview:** project type and stack, in a few lines.
   - **Structure:** folders and files, each with a one-line purpose (layered on a large project).
   - **Entry points:** where the app starts, the main routes, and the main commands.
   - **Where things live:** for example, where auth, database access, or config live.
   - **Conventions found:** naming, folder rules, test locations, and test framework.
5. **Report.** Say where the file is (`my-skills/map.md`), what was skipped, and anything you could not work out (`unclear`). Then stop.
