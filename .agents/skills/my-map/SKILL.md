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
4. **Write `my-skills/map.md`** (create `my-skills/` if missing), overwriting any previous version. Format for lookup, not reading: one fact per line, no intro sentences or paragraphs, paths in backticks from the project root, no bold inside the map (headings are enough), and keep the same headings and area names across scans (if a section has nothing, write `none`). Use these six sections in this exact order:
   - **Header:** scan date and skipped items, so a stale map is easy to spot.
   - **Overview:** project type on one line, stack on one line.
   - **Where things live:** a two-column table (`To work on | Go to`), one task per row, each pointing to the most specific folder or file.
   - **Entry points:** one line per route or command; list each route once, with its path.
   - **Conventions found:** short bullets (naming, folder rules, test locations, test framework), keeping notable exceptions to a convention.
   - **Structure:** one line per folder, with a purpose of 10 words or fewer (layered on a large project); do not repeat details already in the table.
5. **Report.** Say where the file is (`my-skills/map.md`), what was skipped, and anything you could not work out (`unclear`). Then stop.
