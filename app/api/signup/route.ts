import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (!email || String(password).length < 8) return NextResponse.json({ error: "Use a valid email and a password of 8+ characters." }, { status: 400 });
  const e = String(email).toLowerCase();
  if (await prisma.user.findUnique({ where: { email: e } })) return NextResponse.json({ error: "That email already has an account. Sign in instead." }, { status: 409 });
  await prisma.user.create({ data: { email: e, password: await bcrypt.hash(password, 10) } });
  return NextResponse.json({ ok: true });
}
