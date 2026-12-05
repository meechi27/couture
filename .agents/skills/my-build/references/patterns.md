# Patterns to prevent

BUILD reads this file before writing any code and checks the finished work against it. Edit this file to add, remove or reword patterns. The process in SKILL.md does not need to change.

## Code patterns

1. **Generic names.** No `data`, `result`, `handler`, `utils` or similar. Every name says what the thing actually is.
2. **Unrequested extras.** No features, options or flexibility the step did not ask for.
3. **Over-long functions.** One function, one job. Split any function that does many things.
4. **Comments and defensive code only when necessary.** Comment only where the code cannot say it on its own. Use try/catch and null checks only where something can really fail.
5. **No copy-pasted blocks.** Reuse what already exists in the project instead of duplicating it.
6. **No hardcoded values.** Magic numbers and strings become named constants or config.
7. **Match the project's style.** Follow the existing conventions (naming, structure, formatting, patterns already in use) instead of introducing your own.

## Architecture patterns

8. **No giant files or classes.** Do not dump logic into one file or one class. Split by responsibility.
9. **No new dependencies without asking.** Do not add a database, framework or library on your own. If the step needs one, stop and ask the user first.
