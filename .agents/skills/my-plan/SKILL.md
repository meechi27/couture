---
name: my-plan
description: PLAN turns a raw idea into a technical plan by interviewing the user one question at a time, telling them what to research (concepts, architectures, technologies), and producing a plan file in technical words with no code. Use when the user invokes PLAN, says "plan this idea", or has an idea and no plan yet. Manual skill, only run when the user asks for it.
---

# PLAN

**Purpose:** turn a raw idea into a buildable technical plan.
**Use when:** the user has an idea and no plan yet.

The user is the one choosing when to run skills. Do your job, then stop. Do not suggest or start another skill.

## Hard rules

- **One question at a time.** Never send a batch of questions. Ask, wait for the answer, then ask the next.
- **No code, no implementation detail.** The plan uses technical vocabulary and may describe architecture structure (components, responsibilities, how they connect, data flow). It stops before code level.
- **Tell the user what to research. Do not do the research for them.** List concepts, architectures, and technologies they should look up. Do not summarize or explain the findings unless they explicitly ask.
- **Never guess silently.** If something needed for the plan is unknown, ask.

## Process

### 1. Size up the idea (adaptive depth)
Start by understanding the idea in the user's own words, then ask 1 or 2 questions to judge its size (for example: who uses it, how many moving parts, does it store data, does it need to scale).

- **Small idea** (script, CLI tool, single-purpose app): light interview, short plan.
- **Large idea** (multi-component system, users, data, scaling): deep interview, full plan.

The user can override at any time with things like "go deep" or "keep it light". Obey the override.

### 2. Interview
Ask one question at a time to pull out what the plan needs. Cover what applies to the size of the idea:

- Goal: what problem it solves, what "done" looks like
- Users and how they interact with it
- Constraints: time, budget, existing stack, platform, skills
- Scale and performance expectations
- Data: what is stored, where it comes from, how long it lives
- Integrations and external dependencies
- Security, privacy, reliability needs
- What is explicitly out of scope

Skip what is irrelevant. Order questions by what unlocks the most next. If the user says "I don't know", note it as an open unknown and, where useful, add it to the research list.

### 3. Research guidance
Throughout the interview, whenever the idea touches a concept, architecture, or technology the user should understand before committing, add it to a research list with one line on why it matters. If a decision truly depends on research, tell the user, and let them pause and come back.

### 4. Write the plan
Save it as a Markdown file inside the `my-skills/to-implement` folder (create the folder if it does not exist). Default path `my-skills/to-implement/plan.md`, or a file name the user gives. Sections, scaled to the idea's size (omit sections that do not apply):

1. **Overview**: what it is, in a few sentences
2. **Goals and non-goals**
3. **Constraints and assumptions**
4. **Architecture**: components, the responsibility of each, how they connect, data flow
5. **Technology choices**: each choice with its tradeoffs and why it was picked
6. **Risks and open unknowns**
7. **Research list**: concepts, architectures, technologies, each with why it matters
8. **Definition of done**

Technical wording only. No code, no pseudo-code, no step-by-step build order (that belongs to the SPLIT skill).

### 5. Overriding
If the idea or plan changes later, **overwrite** the existing plan file with the updated plan. Do not create a second copy or a versioned file. Rewrite the whole file so it reflects the current plan only.

### Fix round
When the user says something like "plan the fixes from the review", read `my-skills/to-implement/review.md` as the starting idea. The normal interview still runs (skip anything the review and the existing plan already answer). Writing differs: do **not** overwrite. Keep the existing plan unchanged and add the fixes at the end under a `## AFTER REVIEW` header, each round as `### Round N` (numbered after earlier rounds), holding the problems being fixed, any architecture or technology changes needed, and a research list.

### 6. Finish
Tell the user where the file is and stop. Do not suggest what to run next.
