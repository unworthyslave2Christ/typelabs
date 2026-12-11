import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, interval } = await req.json();
  if (!email) return NextResponse.json({ error: "Email is required." }, { status: 400 });
  const plan = interval === "yearly" ? process.env.PAYSTACK_PLAN_PRO_YEARLY : process.env.PAYSTACK_PLAN_PRO_MONTHLY;
  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
    // Passing `plan` makes Paystack create a recurring subscription; amount comes from the plan.
    body: JSON.stringify({ email, plan, callback_url: `${process.env.NEXT_PUBLIC_SITE_URL}/learn/variables-and-types` }),
  });
  const data = await res.json();
  if (!data.status) return NextResponse.json({ error: data.message }, { status: 502 });
  return NextResponse.json({ url: data.data.authorization_url });
}
