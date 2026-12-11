---
name: phase2-plan
description: Phase 2 implementation plan
metadata:
  type: user
---

# Phase 2 Implementation Plan

Now that Phase 1 documentation is complete, the following work will proceed:

## Week 1: Lesson Data Format & Scaffolding
- Define `lib/lessons.ts` interface structure (Lesson, InlineExercise, Solution, Reasoning)
- Create first 3 lessons (Ch. 1: TS setup, Ch. 2: Loops, Ch. 3: Numbers)
- Set up Next.js App Router with Monaco editor integration
- Configure strict TS diagnostics in Monaco

## Week 2: Auth.js & Prisma
- Add Auth.js (v5) to `app/[...nextauth]/route.ts`
- Set up Prisma ORM with Postgres connection (`DATABASE_URL` in `.env`)
- Create User model with `metadata` field for progress tracking
- Implement `/api/progress` PATCH endpoint
- Rate limiting: max 5 progress updates per minute per user

## Week 3: Paystack Integration
- Create `/api/paystack/create-intent` POST endpoint
- Implement `/api/paystack/webhook` with HMAC-SHA512 signature verification
- Test webhook with Paystack test key
- On verification: update user payment status, grant chapter access

## Week 4: Content Creation (Ch. 1–3)
- Write inline exercises with read/fix/write escalation
- Add compiler-error-first feedback for each exercise
- Implement misconception naming in wrong-answer feedback
- Create chapter exercises and challenges
- Build mini-project scaffolding

## Week 5: Design System & UI
- Implement CSS variable tokens from `docs/design-system.md`
- Add light/dark/system theme toggle (persisted in localStorage)
- Build split view desktop / stacked phone layout
- Test reduced motion media query
- Create shared components: Exercise.tsx, BuyButton.tsx, ThemeToggle.tsx, Sidebar.tsx

## Week 6: Testing & Polish
- Type-check all lessons with `tsc --noEmit`
- Test Paystack webhook flow end-to-end
- Test auth flow (sign up, sign in, progress tracking)
- Browser testing at 375px (phone), 768px (tablet), 1440px (desktop)
- Accessibility audit: color contrast, focus-visible, ARIA labels

---
metadata:
  type: user
---