---
name: architecture
description: Next.js stack, Auth.js/Prisma, Paystack, lesson authoring format
metadata:
  type: user
---

# Architecture

## Overview

TypeLabs is a TypeScript-native, interactive course platform built on **Next.js App Router**. All code is type-checked with strict `tsconfig.json` diagnostics. The Monaco editor provides an in-browser TypeScript development environment.

## Tech Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | Next.js 14 (App Router) | `app/` directory, `page.tsx` entries, `layout.tsx` |
| **Language** | TypeScript | Strict mode, `noImplicitAny`, `strictNullChecks` |
| **Editor** | Monaco Editor | In-browser TS editor with compiler diagnostics |
| **CSS** | PostCSS + CSS Variables | Light/dark/theme tokens, reduced motion |
| **Auth** | Auth.js (v5) | Provider-agnostic, JWT sessions, OAuth |
| **Database** | Prisma ORM + Postgres | `.env` (not `.env.local`), migration-based schema |
| **Payments** | Paystack (Nigeria-focused) | Signature-verified webhooks, bank transfer flow |
| **Deployment** | Vercel | Automatic deploys on `git push` |

## Data Flow

### Authentication (Auth.js + Prisma)

1. User signs in via Auth.js OAuth flow (Google, GitHub, or email/password)
2. Auth.js creates a JWT stored in `next-auth/session`
3. On each request, the session user ID is available in `context.session.user.id`
4. Prisma reads the user from the DB using that ID (`.env` variable `DATABASE_URL`)
5. All user-specific data (progress, purchased chapters) is keyed by user ID

### Progress Tracking

```typescript
// Progress is stored in user metadata via Auth.js
// Example: user metadata = { chapterId: '12', progress: 0.75 }
```

- Rate limiting: max 5 progress updates per minute per user (prevents spam)
- Idempotent updates: same progress value = no DB write
- Validation: chapterId must match user's enrolled course

### Paystack Payments

1. User clicks "Purchase" → creates Paystack transaction reference
2. Paystack URL redirected user to payment page
3. On success, Paystack sends **signature-verified webhook** to `/api/paystack/webhook`
4. Webhook verifies `x-paystack-signature` header against request body
5. On verification: update user's payment status in Prisma
6. User redirected to `/learn` with access to purchased chapters

**Webhook signature verification:**
```typescript
// /api/paystack/webhook
import crypto from 'crypto';

export const POST = async (req: Request) => {
  const body = await req.text();
  const signature = req.headers.get('x-paystack-signature')!;
  const hash = crypto.createHmac('sha512', process.env.PAYSTACK_SECRET_KEY!)
    .update(body)
    .digest('hex');

  if (hash !== signature) {
    return new Response('Invalid signature', { status: 400 });
  }

  const event = JSON.parse(body);
  // Handle event...
};
```

## Lesson Authoring Format

### Lesson File Structure (`lib/lessons.ts`)

Lessons are defined as TypeScript data, not hardcoded HTML. Each lesson has:

```typescript
interface Lesson {
  id: string;          // e.g., "1.1" (chapter.section)
  title: string;
  concept: string;     // single concept taught
  codeExample: string; // Monaco editor code (valid TS)
  inlineExercise?: InlineExercise;
  chapterExercise?: ChapterExercise;
  chapterChallenge?: ChapterChallenge;
}

interface InlineExercise {
  prompt: string;          // What the user needs to do
  type: 'read' | 'fix' | 'write';
  hintStages: string[];    // 3 stages of increasing specificity
  solution: Solution;
  reasoning: string;       // Why this approach works
}

interface Solution {
  code: string;            // Correct TypeScript code
  explanation: string;     // Brief reasoning
}
```

### Validation
- All code examples pass `tsc --noEmit` strictly
- Monaco editor shows TS diagnostics in real-time
- Compiler errors are the first feedback user sees (before conceptual explanation)

### Author Workflow
1. Edit `lib/lessons.ts` to add/modify a lesson
2. Run `npm run typecheck` or `npm run build` to validate
3. Changes reflected on next page load (Fast Refresh)
4. No restart needed for lesson data changes

## API Routes

| Route | Method | Description |
| :--- | :--- | :--- |
| `/api/auth/[...nextauth]` | GET/POST | Auth.js OAuth callbacks |
| `/api/progress` | GET/PATCH | Update / read user chapter progress |
| `/api/signup` | POST | Create new user account |
| `/api/paystack/webhook` | POST | Verify Paystack payment, update access |
| `/api/paystack/create-intent` | POST | Create Paystack transaction reference |

## Prisma Schema Notes

- Prisma reads `.env` (not `.env.local`) for `DATABASE_URL`
- Migrations are version-controlled and applied via `prisma migrate deploy`
- The `User` model includes `metadata` field (JSON) for progress/payment tracking
- Read-only access from API routes via `prisma.user.findUnique({ where: { id } })`

## Environment Variables (`.env`)

```
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="..."
PAYSTACK_SECRET_KEY="..."
PAYSTACK_PUBLIC_KEY="..."
```