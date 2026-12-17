---
name: my-split
description: SPLIT splits a technical plan into atomic, checkbox-ready steps written to a Markdown file, each step detailed enough to follow, with no code and with research concepts listed at the end of each step. Use when the user invokes SPLIT, says "split this plan", or has a plan and is about to start building. Manual skill, only run when the user asks for it.
---

# SPLIT

**Purpose:** split a technical plan into atomic steps.
**Use when:** the user has a plan (from PLAN or their own) and is about to start building.

The user is the one choosing when to run skills. Do your job, then stop. Do not suggest or start another skill.

## Hard rules

- **Atomic = one small implementation of one small concept.** If a step touches two concepts, split it. Do not invent separate files or helper/wrapper abstractions for single-use logic—keep steps aligned with direct, readable code.
- **No code.** Steps describe how to do the work in technical words. No code, no pseudo-code.
- **Every step has a checkbox.** Another skill (BUILD) ticks them later.
- **Never guess silently.** If the plan is vague or missing something a step needs, ask the user **one question at a time** until the gap is filled.

## Process

### 1. Read the plan
Read the plan file the user points to. If they did not point to one, default to `my-skills/to-implement/plan.md`; if that does not exist, ask which file (one question).

### 2. Size it up (adaptive depth)
- **Small plan:** few, light steps.
- **Large plan:** many, detailed steps.

The user can override at any time with "go deep" or "keep it light". Obey the override.

### 3. Fill gaps
If the plan is vague about something a step would need, ask one question at a time before writing that step. Do not invent decisions the plan does not contain.

### 4. Write the steps file
Save as a Markdown file inside the `my-skills/to-implement` folder (create the folder if it does not exist). Default path `my-skills/to-implement/steps.md`, or a file name the user gives. Order steps so each one can be done with what earlier steps built. Number every step.

Use exactly this layout for each step:

```
## Step N
- [ ] **Title:** the one small thing this step builds

**Concept:** the single concept this step covers

**How to do it:** the details, in technical words, with no code. Specific enough to follow without guessing.

**Research:** concepts to look up before or while doing this step, or "none"
```

Research items go at the end of the step, as concepts to look up. Do not explain them.

### 5. Overriding
If the plan or the task changes later, **overwrite** the existing steps file with the updated steps. Do not create a second copy or a versioned file. Rewrite the whole file so it reflects the current plan only. If a step is unchanged and was already ticked `- [x]`, keep it ticked; any new or changed step starts unticked. Tell the user which ticks were kept and which steps changed.

### Fix round
Split only the latest `### Round N` from the plan's `## AFTER REVIEW` section, or read `my-skills/to-implement/review.md` directly when the user asks to split findings from a review. Do **not** overwrite: keep every existing step and tick as is, add the fix steps at the end under a `# AFTER REVIEW` header with a bold `**Round N**` line, continue the step numbering, keep all new steps unticked, and use the same step layout.

### 6. Finish
Tell the user where the file is and stop. Do not suggest what to run next.
