---
name: my-map
description: MAP scans the project read-only and writes a lookup and architecture fact file to my-skills/map.md so you, the agent, and other skills can locate files, conventions, and trace feature-level nodes, links, flows, data models, and boundaries fast. Use when the user invokes MAP, wants the project map created or refreshed, or asks to map the codebase. Manual skill, only run when the user asks for it.
---

# MAP

**Purpose:** scan the project and write a map file that the user, the agent, and other skills can read to find things fast and draw accurate feature-level graphs for development decisions from `my-skills/map.md` alone. The map records facts and contains no graphs.
**Use when:** the user wants the map created or refreshed. The user decides when.

The user is the one choosing when to run skills. Do your job, then stop. Do not suggest or start another skill.

## Rules

- **Manual only.** Runs only when invoked. Never starts another skill and never suggests what to run next.
- **One question at a time.** If anything needed for the map is unclear, ask one question and wait. Never batch questions or guess silently.
- **Read-only.** Changes no project code and judges nothing (no opinions about quality).
- **Never guesses.** If you cannot tell what a file or folder is for, write `unclear` and do not invent a purpose. Mark unconfirmed facts `unverified` and incomplete lists `incomplete`.
- **No code, no pseudo-code, and no graphs** in the map. Structured technical facts and paths only.
- **Actual code over names.** Take links, types, and statuses from actual code you read, never from file or folder names.
- **Feature-level scope.** Include only nodes and links that matter at feature level, not every import. Use the same node ID everywhere in the map.
- **Status meaning.** `implemented` means the code exists, not that it was run or tested.
- **Full rescan every time.** Overwrite `my-skills/map.md` on every run with a complete rebuild—no incremental updates.
- **Lives outside `my-skills/to-implement/`.** Always write to `my-skills/map.md` so `REVIEW`'s clean-up never touches it.

## What to skip

Skip everything in `.gitignore`, plus `.git`, installed dependencies (such as `node_modules`), build output, caches and logs, and generated or binary files (images, lockfiles, minified files, compiled output). The map holds only what the user writes or edits.

## Process (run in this order every time)

1. **Confirm the depth.** Use adaptive depth: a small project gets a short, flat map; a large project gets a layered map (folders summarized at the top, detail only where it matters so the map stays concise). Obey user overrides such as `"go deep"` or `"keep it light"`.
2. **Apply the skip rules** above.
3. **Scan the whole project** (read-only), reading entry points, feature modules, schemas, boundaries, tests, and plan files (`my-skills/to-implement/`) so every node, link, flow, and open item is grounded in actual code.
4. **Write `my-skills/map.md`** (create `my-skills/` if missing), overwriting any previous version. Format for lookup, not reading: one fact per line, no intro sentences or paragraphs, paths in backticks from the project root, no bold inside the map (headings are enough), and keep the same headings and area names across scans (if a section has nothing, write `none`). Use these 13 sections in this exact order:
   1. **Header:** scan date, git commit hash (`unverified` if unavailable), and skipped items, so a stale map is easy to spot.
   2. **Overview:** project type on one line, stack on one line.
   3. **Where things live:** a two-column table (`To work on | Go to`), one task per row, each pointing to the most specific folder or file.
   4. **Entry points:** one line per route or command; list each route once, with its path.
   5. **Conventions found:** short bullets (naming, folder rules, test locations, test framework), keeping notable exceptions to a convention.
   6. **Structure:** one line per folder, with a purpose of 10 words or fewer (layered on a large project); do not repeat details already in the table.
   7. **Nodes:** table (`ID | Type | Path | Status`), one feature-level node per row, using the same node ID everywhere and status `implemented`, `stub`, `mock`, or `unverified`.
   8. **Links:** table (`FROM -> TO | Relation | Evidence`), using `renders`, `calls`, `reads`, `writes`, `imports`, `guards`, or `redirects` as the relation and `file and symbol` as evidence, verified from actual code.
   9. **User flows:** one line per flow using ordered node IDs, including validation, auth, and failure paths.
   10. **Data model:** one table/entity per line with table name, key fields, and relations with cardinality.
   11. **Boundaries:** browser, server, and external boundaries, listing which nodes belong to each.
   12. **Shared modules:** each shared module on its own line with the node IDs that depend on it.
   13. **Open items:** TODOs, mock data, features with no tests, and the next step from plan files (`my-skills/to-implement/`).
5. **Report.** Say where the file is (`my-skills/map.md`), what was skipped, and anything you could not work out (`unclear` or `unverified`). Then stop.
