# TypeLabs Master Product & Curriculum Prompt

## Overview & Core Vision
TypeLabs is an interactive, paid TypeScript course and platform (deployed at [TypeLabs Zeta](https://typelabs-zeta.vercel.app/)) that teaches TypeScript by doing. It uses Brian Heinold's *"A Practical Introduction to Python Programming"* (263 pages, CC BY-NC-SA 3.0) strictly as a pedagogical syllabus and reference. **All exercises, examples, code snippets, and projects must be 100% original, TypeScript-native content.**

---

## 1. Pedagogical Architecture & Curriculum Progression

### Part I: Core TypeScript & Early Array Mastery (Chapters 1–9)
- **Early Array Methods Introduction**: Introduce all core array methods (`push`, `pop`, `slice`, `includes`, `indexOf`, `length`, `forEach`, `map`, `filter`, `find`, `reduce`, `split`, `reverse`, `join`) right alongside loops and basic data structures.
- **Visual Aids & Abstraction**: Provide rich visual aids and abstract away complex DOM or looping boilerplate early on so students focus purely on array manipulation and type logic.
- **Heinold Adaptation**: Map all exercises from Heinold's chapters (Numbers, Strings, Conditionals, Loops, Functions, Arrays, Dictionaries) into idiomatic, strictly-typed TypeScript exercises with staged hints, compiler-error-first feedback, and mandatory `Reasoning` explanations.

### Part II: DOM Integration & Browser Projects (Chapters 10–16)
- **Transition to the DOM**: Replace Heinold's Tkinter GUI chapters with modern browser/DOM concepts.
- **Student Workflow**: Students progress from abstracted sandbox environments to creating their own local `index.html` files, writing TypeScript, and integrating the compiled `main.js` script.
- **Input & Events**: Utilize DOM getters and event handlers for student input and dynamic rendering.

### Part III: Intermediate & Advanced TypeScript (Chapters 17–25)
- Higher-Order Functions, Object Types & Interfaces, Classes & OOP, Discriminated Unions, Regular Expressions, Date/Time, and File I/O.

### Part IV: Production & Ecosystem Chapters (Chapters 26–29)
- **Authentication**: Auth.js v5 credentials flow and Prisma ORM integration.
- **Payments**: Paystack subscription integration (monthly/yearly Pro tier with HMAC-SHA512 verification) powering access control across lessons.
- **Capstone Project**: Full-stack shipped application.

---

## 2. Student Interface & UX Design (Inspired by Eloquent JavaScript)
- **Interactive Code Runner**: Model student UX after [Eloquent JavaScript Code Sandbox](https://eloquentjavascript.net/code/#3.3) and [eloquentjavascript.net/code](https://eloquentjavascript.net/code), featuring Monaco Editor with strict compiler diagnostics (`strict: true`, `target: ES2020`, `noEmit: true`, `lib: ["es2020", "dom"]`).
- **Visual Feedback**: Real-time console output, visual data structure rendering, staged hints (`hintStages`), and misconception analysis.
- **Accessibility & Design Tokens**: CSS-variable tokens (`--bg`, `--fg`, `--muted`, `--accent`, `--error`, `--success`, `--code-bg`), light/dark/system theme support via `ThemeToggle`, 65-character measure, and reduced motion.

---

## 3. Access Control & Paystack Monetization
- Freemium model: Chapters 1–3 free; Chapters 4+ gated behind Pro tier.
- Paystack checkout and webhook verification handlers (`/api/paystack/checkout`, `/api/paystack/webhook`) instantly update `User.isPro` in SQLite/PostgreSQL via Prisma.
