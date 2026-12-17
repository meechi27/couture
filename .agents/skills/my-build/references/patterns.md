# Patterns to prevent

**#1 Priority: Readability and familiarity.** Write direct, plain code a developer can read top-to-bottom without jumping across files. BUILD reads this file before writing any code and checks the finished work against it. Edit this file to add, remove or reword patterns. The process in SKILL.md does not need to change.

## Code patterns

1. **Generic names.** No `data`, `result`, `handler`, `utils` or similar. Every name says what the thing actually is.
2. **Unrequested extras.** No features, options or flexibility the step did not ask for.
3. **Over-long functions.** Split only when a function is genuinely hard to follow or mixes unrelated work—do not extract trivial one-line helpers.
4. **Comments and defensive code only when necessary.** Comment only where the code cannot say it on its own. Use try/catch and null checks only where something can really fail.
5. **No premature abstraction or unnecessary duplication.** Keep logic inline for 1–2 uses; extract a shared helper or component only when it is repeated in 3+ places, genuinely complex, or must be isolated for unit testing.
6. **No magic values, but keep obvious literals inline.** Extract constants only for real config, shared domain rules, or values repeated in 3+ places. Keep obvious single-use UI labels, placeholders, and one-off strings inline.
7. **Match the project's style.** Follow the existing conventions (naming, structure, formatting, patterns already in use) instead of introducing your own.

## Architecture patterns

8. **No giant files or classes, and no micro-files.** Keep related code together unless splitting removes real duplication (3+ uses) or enables testing. Do not create new files or wrapper components for single-caller code.
9. **No new dependencies without asking.** Do not add a database, framework or library on your own. If the step needs one, stop and ask the user first.
