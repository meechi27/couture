# Review patterns to prevent

**#1 Priority: Readability and familiarity.** Prefer direct, plain code over cleverness or fragmentation. REVIEW reads this file in full before inspecting code. This list extends and rewrites BUILD's list at senior-engineer level; adding more patterns is welcome, removing existing ones is not. The process in `SKILL.md` does not need to change.

## A. Conformance to steps and plan

1. **Missing:** anything a step or the plan asked for that is not there.
2. **Extra:** anything built that no step or plan asked for.
3. **Deviation:** code that departs from the architecture in the plan (components, responsibilities, data flow).

## B. Carried over from BUILD, stricter

4. **Naming:** generic names, and names inconsistent with the rest of the project.
5. **Function size and focus:** functions that are genuinely hard to follow or mix unrelated work. Do not ask to extract trivial single-use helpers.
6. **Duplication vs. premature abstraction:** flag real copy-pasted logic (3+ places), and also flag unnecessary helpers, wrappers, or variables created for only 1–2 uses.
7. **Hardcoded values:** only flag magic numbers/strings that represent real config, shared domain rules, or repeated values (3+ places)—never ask to extract obvious single-use UI labels or one-off strings into constants.
8. **Style:** departures from the project's existing conventions.
9. **Comments:** noise that restates the code, or missing where the code cannot explain itself.
10. **Defensive code:** protection where nothing can fail, or no protection where something can.
11. **File and class size:** giant files or classes, or mixed responsibilities. Only flag splitting when it removes real duplication or enables testing—do not suggest splitting single-caller code across files just for line count.
12. **Dependencies:** anything added that the plan did not call for.

## C. Senior engineer checks

13. **Correctness:** logic errors, off-by-one mistakes, unhandled edge cases, race conditions.
14. **Error handling:** swallowed errors, vague error messages, no failure path.
15. **Security:** missing input validation, injection risks, secrets in code, missing authorization checks.
16. **Coupling and cohesion:** modules that know too much about each other, circular dependencies, wrong dependency direction.
17. **Separation of concerns:** business logic mixed with I/O, UI or storage.
18. **Dead code:** unused functions, variables, imports, and leftover debug code.
19. **Performance:** obvious problems only, such as repeated queries in loops, unnecessary work, blocking calls.
20. **Resource handling:** unclosed connections or files, leaks.
21. **Consistency of interfaces:** similar things exposed in different ways.
2. **Testability:** code that cannot be tested without heavy setup.
23. **Logging and observability:** missing where failures need tracing, or logging sensitive data.
24. **Documentation:** README or docs that no longer match the code.
