---
name: content-standards
description: One concept per exercise, realistic scenarios, read/fix/write escalation, etc.
metadata:
  type: user
---

# Content Standards

All TypeLabs content must be original TypeScript-native material. The Heinold PDF is a pedagogy reference only; no text/examples/exercises may be copied verbatim.

## Exercise Guidelines

### One Concept per Exercise
- Each exercise focuses on a single TypeScript concept
- No compound exercises that test multiple independent concepts
- Escalate difficulty within a chapter: start basic, end applied

### Realistic Scenarios (No foo/bar)
- Exercises use real-world TypeScript scenarios
- Avoid generic placeholders; use meaningful variable/function names
- Examples: validating user input, formatting data, composing types

### Read / Fix / Write Escalation
Every inline exercise follows this progression:

1. **Read** — Read a code snippet and predict output or identify what's wrong
2. **Fix** — Given broken code, fix the TypeScript error(s)
3. **Write** — Write code from a specification (most difficult)

**Example progression for a "type inference" chapter:**
- Read: "What is the type of `const x = 5;`?"
- Fix: "The following code has an error — fix it: `const x: string = 5;`"
- Write: "Write a function that takes a number and returns its square, with proper typing."

### Compiler Errors Before Explanation
- Exercise feedback must reference the TypeScript compiler error before any conceptual explanation
- Users should first see `TS2322` or similar, then reason about why
- This builds compiler-reading skills

### Wrong-Answer Feedback Naming Misconception
- When a user gives a wrong answer, feedback must not say "Wrong — try again"
- Instead: name the specific misconception, e.g.
  - "Using `number` instead of `string` for the input parameter"
  - "Missing the `readonly` modifier on the tuple"
  - "Forgetting that `range()` is exclusive of the upper bound"

### Staged Hints
- Hints are provided in stages, increasing in specificity
- Stage 1: General direction ("Check the type annotation")
- Stage 2: Code hint ("Add a colon after the parameter name")
- Stage 3: Partial code ("`function square(x: number):`")
- Final hint: Only after all stages exhausted

### Reasoning in Every Solution
- Every exercise solution includes a "Reasoning" section explaining
  - Why this approach works
  - What TypeScript feature enables it
  - How it relates to the concept being taught

### Chapter Challenge + Mini-Project
- **Chapter Challenge** at end of each chapter: synthesizes 2-3 concepts from that chapter. Realistic but self-contained (e.g., "Build a type-safe query builder").
- **Mini-Project** at end of each part: integrates concepts across multiple chapters. Shipped application feature (e.g., "Add authentication to the portfolio app").

## Inline Exercise Placement
- Inline exercise every ~3-5 minutes of reading
- Placed after a new concept is introduced and a small code example is shown
- Does not exceed 3-5 lines of code

## Exercise Distribution by Chapter Type
| Chapter Type | Inline Exercises | Chapter Exercises | Chapter Challenge | Mini-Project |
| :--- | :---: | :---: | :---: | :---: |
| Core (Ch. 1–9) | 6–8 | 1 | 1 | — |
| Browser/DOM (Ch. 10–16) | 6–8 | 1 | 1 | — |
| Intermediate (Ch. 17–24) | 6–8 | 1 | 1 | — |
| Special (Ch. 26–29) | 3–5 | 1 | 1 | 1 |