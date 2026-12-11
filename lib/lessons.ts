// TypeLabs Lesson Data — Chapter 1–3
// This file defines the lesson structure and first lessons for TypeLabs.
// It is referenced by app/learn/[slug]/page.tsx and components/Exercise.tsx.

export type Lesson = {
  id: string;
  chapter: number;
  section: number;
  slug: string;
  free: boolean;
  title: string;
  concept: string;
  intro: string;  // added
  codeExample: string;
  inlineExercise?: InlineExercise;
  chapterExercise?: ChapterExercise;
  chapterChallenge?: ChapterChallenge;
};

export type InlineExercise = {
  prompt: string;
  type: ExerciseType;
  hintStages: HintStage[];
  solution: Solution;
  reasoning?: Reasoning;
  intro?: string;
};

export type ChapterExercise = {
  prompt: string;
  type: ExerciseType;
  hintStages: HintStage[];
  solution: Solution;
  reasoning?: Reasoning;
};

export type ChapterChallenge = {
  prompt: string;
  multiConcept: string[];
  solution: Solution;
  reasoning?: Reasoning;
};

export type Solution = {
  code: string;
  explanation?: string;
  reasoning?: Reasoning;
};

export type Reasoning = {
  explanation: string;
};

export type HintStage = {
  title: string;
  code?: string;
  explanation: string;
};

export type ExerciseType = "read" | "fix" | "write";

// ==== Chapter 1: TypeScript Setup & First Program ====

export const lessons1: Lesson[] = [
  {
    id: "1.1",
    chapter: 1,
    section: 1,
    slug: "1.1",
    free: true,
    title: "1.1 TS Setup & Monaco Editor",
    concept:
      "Initializing a TypeScript project with strict tsconfig; the Monaco editor provides an in-browser TypeScript development environment with real-time compiler diagnostics.",
    intro: "Initializing a TypeScript project with strict tsconfig; the Monaco editor provides an in-browser TypeScript development environment with real-time compiler diagnostics.",
    codeExample: `// TypeScript strict setup
// .config/tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2020",
    "noImplicitAny": true,
    "strictNullChecks": true,
    "module": "commonjs",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}`,
    inlineExercise: {
      prompt: "Read the tsconfig.json above. What does `strict: true` enable?",
      type: "read",
      intro: "Initializing a TypeScript project with strict tsconfig; the Monaco editor provides an in-browser TypeScript development environment with real-time compiler diagnostics.",
      hintStages: [
        { title: "Check the tsconfig.json comment", code: undefined, explanation: "Look at the comment directly above strict: true." },
        { title: "Recall strict mode checks", code: undefined, explanation: "strict enables: noImplicitAny, strictNullChecks, strict function types, and more." },
        { title: "Type-check the config", code: undefined, explanation: "`strict: true` is shorthand for enabling all strict-type-checking options at once." },
      ],
      solution: {
        code: "`strict: true` enables all strict-type-checking options in TypeScript, including `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, and others. It ensures the compiler catches implicit any, null errors, and unsafe patterns.",
        explanation: "When you set `strict: true` in tsconfig.json, TypeScript enables a collection of strict type-checking flags. This is the recommended starting point for any TypeScript project.",
        reasoning: { explanation: "The `strict` flag is TypeScript's gatekeeper. Without it, many type errors go undetected. Setting it early builds compiler-reading skills that will serve you in every later chapter." },
      },
    },
    chapterExercise: {
      prompt:
        "Update the tsconfig.json above to also enable `strictFunctionTypes`. What changes might you expect in function parameter checking?",
      type: "fix",
      hintStages: [
        { title: "Add the flag", code: "strictFunctionTypes", explanation: "Add `strictFunctionTypes: true` alongside `strict: true`." },
        { title: "Understand the difference", code: undefined, explanation: "With strictFunctionTypes, function parameters are checked for contravariance; without it, they use covariant checking." },
        { title: "Test it", code: undefined, explanation: "Try passing a wider-function to a narrower-function variable and see the error." },
      ],
      solution: {
        code: "`strictFunctionTypes: true` enables checking that function parameters are compatible in the reverse direction (contravariant). This means a function expecting a more specific parameter type won't accept a function that accepts a broader type.",
        explanation: "Without strictFunctionTypes, TypeScript uses covariance for function parameters, which can allow assigning a function with broader parameters to a variable expecting narrower ones. With it, the assignment is rejected, preventing runtime type errors.",
        reasoning: { explanation: "Seeing how strictFunctionTypes changes function assignment checking prepares you for higher-order functions in Chapter 21." },
      },
    },
    chapterChallenge: {
      prompt:
        "Write a function `safeDivide(a: number, b: number): number | undefined` that returns `undefined` when `b` is 0, and `a / b` otherwise. Include a call that tests both paths.",
      multiConcept: ["function return types", "conditional logic", "type narrowing"],
      solution: {
        code: `function safeDivide(a: number, b: number): number | undefined {
  if (b === 0) return undefined;
  return a / b;
}

const q = safeDivide(10, 2);
const r = safeDivide(10, 0);
// q is 5, r is undefined`,
      },
      reasoning: { explanation: "The conditional `b === 0` is a narrow type guard that TypeScript recognizes: after the check, `b` is confirmed non-zero in the else branch, allowing the division. The union return type `number | undefined` is the idiomatic way to express a computation that may fail, forcing callers to handle both cases." },
    },
  },
];

// ==== Chapter 2: Loops & Iteration ====

export const lessons2: Lesson[] = [
  {
    id: "2.1",
    chapter: 2,
    section: 1,
    slug: "2.1",
    free: true,
    title: "2.1 For Loops & range",
    intro: "The `for...of` loop iterates over iterables; `range()`-style iteration uses `for (let i = 0; i < n; i++)` with a counter.",
    concept:
      "The `for...of` loop iterates over iterables; `range()`-style iteration uses `for (let i = 0; i < n; i++)` with a counter.",
    codeExample: `// Classic C-style for loop
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

// Prints: 0 1 2 3 4`,
    inlineExercise: {
      prompt: "Read the for loop above. What numbers will be printed, and why does the loop stop at 4?",
      type: "read",
      hintStages: [
        { title: "Check the loop condition", code: undefined, explanation: "The condition `i < 5` means the loop runs while i is less than 5." },
        { title: "Trace the first 3 iterations", code: undefined, explanation: "i starts at 0, then 1, then 2. Each iteration increments i by 1." },
        { title: "Why i < 5 stops at 4", code: undefined, explanation: "When i becomes 5, the condition `5 < 5` is false, so the loop body does not execute." },
      ],
      solution: {
        code: "The loop prints 0, 1, 2, 3, 4. The loop starts with i = 0, and each iteration increments i by 1. The condition `i < 5` is true for i = 0, 1, 2, 3, 4 and false when i = 5, so the loop body executes exactly 5 times, printing those values.",
        explanation: "The three parts of a for loop are: (1) start (let i = 0), (2) keep-going condition (i < 5), and (3) step (i++). The loop runs as long as the condition is true.",
        reasoning: { explanation: "Understanding the three parts of for loop — initialization, condition, and increment — is foundational for all later loop types while and for-of." },
      },
    },
    chapterExercise: {
      prompt:
        "Write a for loop that prints the numbers 10, 9, 8, ..., 2, 1 (counting down). Allow the user to specify the starting number via a variable `start`.",
      type: "write",
      hintStages: [
        { title: "Set up the loop structure", code: "for (let i = start; ; i--) {", explanation: "Start at `start`, decrement i each iteration." },
        { title: "Add the stop condition", code: "for (let i = start; i >= 1; i--) {", explanation: "Stop when i is less than 1." },
        { title: "Add the print statement", code: "for (let i = start; i >= 1; i--) { console.log(i); }", explanation: "Print each value." },
      ],
      solution: {
        code: `function countDown(start: number) {
  for (let i = start; i >= 1; i--) {
    console.log(i);
  }
}

countDown(5);
// Prints: 5 4 3 2 1`,
      },
      reasoning: { explanation: "Counting down requires setting the loop variable to the start value, decrementing (`i--`), and checking `i >= 1` as the continuation condition." },
    },
    chapterChallenge: {
      prompt:
        "Write a program that uses exactly two for loops to print a shape like below (height specified by variable `h`):\n*\n**\n***\n****\n*****\n*****\n****\n***\n**\n*",
      multiConcept: ["nested loop structure", "mirrored printing", "loop variable control"],
      solution: {
        code: `function printRoof(h: number) {
  // Upper half including middle
  for (let i = 1; i <= h; i++) {
    process.stdout.write('*'.repeat(i) + '\\n');
  }
  // Lower half (mirror, excluding the middle row already printed)
  for (let i = h - 1; i >= 1; i--) {
    process.stdout.write('*'.repeat(i) + '\\n');
  }
}

printRoof(5);
// Prints a diamond of height 9 (2*5 - 1)`,
      },
      reasoning: { explanation: "The first for loop prints the top half of the diamond, increasing the number of stars each row from 1 to h. The second for loop prints the bottom half, decreasing from h-1 back to 1. Together they form a diamond shape." },
    },
  },
];

// ==== Chapter 3: Numbers & Math ====

export const lessons3: Lesson[] = [
  {
    id: "3.1",
    chapter: 3,
    section: 1,
    slug: "3.1",
    free: true,
    title: "3.1 Numbers & the Math Object",
    concept:
      "The `Math` object provides static methods for common math operations: `Math.round`, `Math.floor`, `Math.ceil`, `Math.random`, and `Math.max`/`Math.min`.",
    intro: "The `Math` object provides static methods for common math operations: `Math.round`, `Math.floor`, `Math.ceil`, `Math.random`, and `Math.max`/`Math.min`.",
    codeExample: `// Rounding
console.log(Math.round(4.7)); // 5
console.log(Math.floor(4.7)); // 4
console.log(Math.ceil(4.5));    // 5

// Random integer from 0 to 9
const rand = Math.floor(Math.random() * 10);
// rand is somewhere between 0 and 9 inclusive

// Min/Max
console.log(Math.max(3, 7, 1)); // 7
console.log(Math.min(-1, 5, 2)); // -1`,
    inlineExercise: {
      prompt:
        "Read the Math examples above. What does `Math.floor(Math.random() * 10)` produce? Explain in your own words.",
      type: "read",
      hintStages: [
        { title: "Break it into two steps", code: undefined, explanation: "First compute `Math.random() * 10`, then apply `Math.floor`." },
        { title: "Range of Math.random()", code: undefined, explanation: "Math.random() returns a number in [0, 1) — 0 inclusive, 1 exclusive." },
        { title: "Multiply by 10 shifts range", code: undefined, explanation: "Multiplying by 10 gives a number in [0, 10). Floor then gives integer 0..9." },
      ],
      solution: {
        code: "`Math.floor(Math.random() * 10)` produces an integer randomly chosen from 0, 1, 2, ..., 9 (inclusive on both ends). `Math.random()` returns a number x where 0 ≤ x < 1. Multiplying by 10 gives a number in [0, 10). `Math.floor` then truncates to the integer part, yielding 0 through 9.",
        reasoning: { explanation: "This pattern — `Math.floor(Math.random() * N)` — is the standard way to generate a random integer in [0, N). It appears in many programming contexts, from simple games to simulations. Understanding why it works (random × scale → floor → integer) builds the mental model for more complex probability later." },
      },
      reasoning: { explanation: "See above." },
    },
    chapterExercise: {
      prompt:
        "Write a function `randomInt(min: number, max: number): number` that returns a random integer from min to max inclusive. Hint: use `Math.random() * (max - min + 1)` then floor and add min.",
      type: "write",
      hintStages: [
        { title: "Scale the random range", code: "Math.random() * (max - min + 1)", explanation: "This gives a number in [0, max-min+1)." },
        { title: "Shift into position", code: "Math.floor(... ) + min", explanation: "Floor then adds min to shift the range to [min, max+1), giving min..max inclusive." },
        { title: "Test with min=3, max=7", code: undefined, explanation: "Should return 3, 4, 5, 6, or 7." },
      ],
      solution: {
        code: `function randomInt(min: number, max: number): number {
  const range = max - min + 1;        // number of integers in the range
  const offset = Math.random() * range; // [0, range)
  return Math.floor(offset) + min;     // min .. max inclusive
}

const n = randomInt(3, 7);
// n is 3, 4, 5, 6, or 7`,
      },
      reasoning: { explanation: "The +1 in `max - min + 1` is the same off-by-one pattern that appears in Heinold's `range()` chapter (range(1,5) produces 1,2,3,4 — stopping one short of 5). Being aware of inclusive vs. exclusive bounds is critical for both loop ranges and random-number ranges." },
    },
    chapterChallenge: {
      prompt:
        "Write a function `rollDice(sides: number): number` that simulates rolling a polyhedral die with the given number of sides. Then write a function `expectedValue(trials: number): number` that rolls the die that many times and returns the average.",
      multiConcept: ["Math.random", "loop accumulation", "average computation"],
      solution: {
        code: `function rollDice(sides: number): number {
  return Math.floor(Math.random() * sides) + 1; // 1 .. sides inclusive
}

function expectedValue(sides: number, trials: number): number {
  let total = 0;
  for (let i = 0; i < trials; i++) {
    total += rollDice(sides);
  }
  return total / trials;
}

// Example: expected value of a d6 rolled 10000 times
const avg = expectedValue(6, 10000);
// avg should be close to 3.5`,
      },
      reasoning: { explanation: "Simulating random events over many trials (Monte Carlo method) is a powerful way to verify theoretical expected values, reinforcing both probability concepts and accumulation loops." },
    },
  },
];

// ==== Exported combined list ====

export const lessons = [...lessons1, ...lessons2, ...lessons3];