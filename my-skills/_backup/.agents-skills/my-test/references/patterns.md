# Test patterns to prevent

TEST reads this file before writing any test and checks the finished tests against it. Edit this file to add, remove or reword patterns. The process in SKILL.md does not need to change.

1. **No tests that repeat the implementation.** Tests check behavior, not a mirror of the code. A test must not pass whatever the code does.
2. **No over-mocking.** Fake only what you must (external services, time, randomness, slow or unsafe resources). The test must still prove something about real code.
3. **No weak or missing assertions.** Every test has an assertion that can actually fail.
4. **One test, one behavior (grouped logically).** A test does not check many unrelated things; group related cases under clear `describe` blocks (for example valid inputs, validation failures, edge cases).
5. **Clear test names.** The name says what behavior is being checked. No `test1`, no `works correctly`.
6. **Not only the happy path.** Cover edge cases and error cases as well.
7. **Never bend to pass.** Do not change a test or the code just to make a test pass.
