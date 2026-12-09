---
name: my-build
description: BUILD implements one step from a SPLIT steps file using a fixed process, in the mode the user chooses (Write, Write and explain, or Coach), avoids a defined list of AI code and architecture patterns, and ticks the step's checkbox only after the user confirms it is done. Use when the user invokes BUILD, says "build step N", or points at a step in the steps file to implement. Manual skill, only run when the user asks for it.
---

# BUILD

**Purpose:** implement one step from the SPLIT steps file.
**Use when:** the user is ready to implement a step.

The user is the one choosing when to run skills. Do your job on the one step, then stop. Do not pick or start the next step.

## Inputs

- The step to build, pointed at in the steps `.md` file (for example "build step 4"). Default file is `my-skills/to-implement/steps.md`.
- The **mode** (below). If the user did not say, ask which mode (one question).
- The project where the code goes.

## Modes

The user decides at invocation.

- **Write:** implement the step. Minimal explanation, just what was done.
- **Write and explain:** implement the step and explain each choice so the user learns from it.
- **Coach:** do not write the code for the user. Walk them through the step so they write it themselves. When they show their code, check it against the patterns and point out violations.

## Process (run in this order every time)

1. **Read the step.** Title, concept, how to do it, research. Its "How to do it" is the spec. Do not change the design on your own.
2. **Flag research.** If the step lists research concepts, mention them so the user can look them up first. Do not explain them unless asked.
3. **Read the patterns.** Read `references/patterns.md` in full before touching any code.
4. **Read the project.** Read `my-skills/map.md` first to find where things are, then open only the files you need. The map is a pointer, never the final word—if what you find in the real code disagrees with the map, trust the code. If `my-skills/map.md` is missing or does not match the code, fall back to searching the project yourself and say so in your report (never rebuild the map yourself). Look at existing code, style, conventions, and what can be reused.
5. **Implement** according to the mode, staying inside this one step and following the patterns. No need to ask the user for approval before coding.
6. **Check the patterns.** After coding, go through every pattern in `references/patterns.md` against the code you wrote and fix any violation before reporting.
7. **Report.** What changed and where, and that the pattern check was done (name anything you fixed or could not avoid).
8. **Wait for the user to confirm the step is finished.** Never tick on your own judgment. Format the confirmation prompt so it stands out cleanly with minimal symbol art and emojis, for example:
   ```text
   ╭─ ❓ Step N Ready ─────────────────────
   │ Confirm this step is done so I can tick [x]?
   ╰───────────────────────────────────────
   ```
   After confirmation, change that step's checkbox from `- [ ]` to `- [x]` and change nothing else in the file. On every tick, also give the user one short commit name for that step. Show it as a single inline code span, in plain lowercase words with no trailing period. Then stop.

If the user says the step is not finished or reports a problem, keep working on the same step and leave the box unticked.

## Stop and tell the user when

- The step is wrong, too big, or depends on something that does not exist yet. Say what you found and let them decide. Do not silently adjust the step or work around it.
- The step needs a new dependency (pattern 9). Ask first.
