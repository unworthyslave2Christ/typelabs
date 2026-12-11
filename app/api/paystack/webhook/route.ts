import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const raw = await req.text();
  const sig = crypto.createHmac("sha512", process.env.PAYSTACK_SECRET_KEY!).update(raw).digest("hex");
  if (sig !== req.headers.get("x-paystack-signature")) return new NextResponse("Bad signature", { status: 401 });
  const event = JSON.parse(raw);
  const email = event.data?.customer?.email?.toLowerCase();
  if (email) {
    if (event.event === "charge.success" || event.event === "subscription.create")
      await prisma.user.updateMany({ where: { email }, data: { isPro: true } });
    if (event.event === "subscription.disable" || event.event === "subscription.not_renew")
      await prisma.user.updateMany({ where: { email }, data: { isPro: false } });
  }
  return NextResponse.json({ received: true });
}
