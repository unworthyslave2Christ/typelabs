# TypeLabs
1. `npm install && cp .env.example .env.local`
2. Paystack dashboard: create two Plans (monthly, yearly); put the PLN_ codes in .env.local.
3. Set the webhook URL to `https://<your-domain>/api/paystack/webhook`.
4. Create a Postgres database, set DATABASE_URL and AUTH_SECRET, then `npx prisma db push`
5. `npm run dev`

## Next steps
- Auth (Auth.js or Clerk) and a database (Postgres + Prisma): store users, progress, and `isPro`.
- Webhook TODOs in `app/api/paystack/webhook/route.ts`; replace `isPro()` in the lesson page.
- Swap the textarea for Monaco to get real compiler errors in the editor.
- Add Stripe later for card payers outside Nigeria.
