---
name: curriculum
description: Heinold topic to TypeLabs chapter mapping plus TS-only chapters
metadata:
  type: user
---

# Curriculum Mapping: Heinold "A Practical Introduction to Python Programming" → TypeLabs

## Overview

Maps the 263-page, 25-chapter Heinold Python book structure to TypeLabs TypeScript curriculum. **All exercises and examples are original TypeScript-native content**; the Heinold structure is used only for pedagogy reference.

## Part I → TypeLabs Core Chapters (Chapters 1–9)

| Heinold Part I (Basics) | TypeLabs Chapter | TypeScript Concepts |
| :--- | :--- | :--- |
| Chapter 1: Getting Started | Ch. 1: TS Setup & Monaco Editor | `tsconfig`, first TS program, editor fundamentals |
| Chapter 2: For Loops | Ch. 2: Loops & Iteration | `for` loops, `range()` equivalent, array iteration |
| Chapter 3: Numbers | Ch. 3: Numbers & Math | `number` type, math operations, `Math` object |
| Chapter 4: If Statements | Ch. 4: Conditionals | `if`/`else`, comparison operators, short-circuit |
| Chapter 5: Misc Topics I | Ch. 5: Types & Type Inference | Union types, type narrowing, `never`, `unknown` |
| Chapter 6: Strings | Ch. 6: String Manipulation | `string` type, template literals, `string` methods |
| Chapter 7: While Loops | Ch. 7: Loop Control | `while`/`do-while`, loop invariants, `break`/`continue` |
| Chapter 8: Misc Topics II | Ch. 8: Arrays & Tuples | `[]`, readonly tuples, array methods |
| Chapter 9: Functions (Intro) | Ch. 9: Functions | Function declarations, expressions, parameters/returns |

## Part II → TypeLabs Browser/DOM Chapters (Chapters 10–16)

**Heinold Part II (Tkinter GUI) is REPLACED** with browser/DOM projects per TypeLabs requirements:

| TypeLabs Chapter | DOM/Concept | Replaces Heinold Tkinter Topic |
| :--- | :--- | :--- |
| Ch. 10: Events & Input | DOM event handling, form input | Tkinter widget events |
| Ch. 11: State & Rendering | React-like state updates, re-render | Tkinter `mainloop()` / variable tracing |
| Ch. 12: Components | Compound components, composition | Tkinter frames / widget hierarchy |
| Ch. 13: Local Storage | `localStorage`/`sessionStorage` | Tkinter no persistent state |
| Ch. 14: APIs & Fetch | `fetch()`/REST APIs | Tkinter no network built-in |
| Ch. 15: Canvas & Graphics | Canvas API, drawing | Tkinter Canvas widget |
| Ch. 16: Project: Portfolio | Build a complete portfolio app | Tkinter final GUI project |

## Part III → TypeLabs Intermediate Chapters (Chapters 17–24)

| Heinold Part III (Intermediate) | TypeLabs Chapter | TypeScript Concepts |
| :--- | :--- | :--- |
| Chapter 17: Misc Topics III | Ch. 18: Dates & Time | `Date`, `toISOString()`, formatting |
| Chapter 18: Dictionaries | Ch. 19: Object Types & Interfaces | Index signatures, mapped types |
| Chapter 19: Text Files | Ch. 20: File Reading & Writing | `fs.promises`, file I/O operations |
| Chapter 20: Functions (Advanced) | Ch. 21: Higher-Order Functions | `map`, `filter`, `reduce`, callbacks |
| Chapter 21: OOP | Ch. 22: Classes & Interfaces | `class`, `extends`, implements |
| Chapter 22: Regular Expressions | Ch. 23: Pattern Matching | `RegExp`, `.test()`, `.match()` |
| Chapter 23: Math | Ch. 24: Math & `Math` Object | `Math` static methods, random |
| Chapter 24: Working with Functions | Ch. 25: Type Guards & Discriminated Unions | `in` operator, `assertType` patterns |

## TypeLabs-Only Chapters (No Heinold Equivalent)

These chapters are native to TypeScript/Node.js development:

- **Ch. 26: Authentication & Auth.js** — No Python equivalent; Auth.js/Prisma integration
- **Ch. 27: Paystack Payments** — No Python equivalent; Nigeria-focused payment integration
- **Ch. 28: PostgreSQL & Prisma** — No Python equivalent; database ORM & migrations
- **Ch. 29: Capstone Project** — Integrate all concepts into shipped application

---

## Chapter Structure (TypeLabs Format)

Each TypeLabs chapter follows this format:

1. **Introduction** — one concept, realistic scenario (no foo/bar)
2. **Lesson** — interactive example in Monaco editor with strict TS diagnostics
3. **Inline Exercise** — every ~3-5 minutes of reading; read/fix/write escalation
4. **Chapter Exercise** — one focused concept, realistic scenario
5. **Chapter Challenge** — mini-project synthesizing 2-3 concepts
6. **Mini-Project** (end-of-part) — larger integrated application