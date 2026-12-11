import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const s = await auth();
  const userId = (s?.user as any)?.id as string | undefined;
  if (!userId) return NextResponse.json({ saved: false, reason: "not authenticated" });
  const { slug } = (await req.json()) as { slug: string };
  await prisma.progress.upsert({
    where: { userId_slug: { userId, slug } },
    update: {},
    create: { userId, slug },
  });
  return NextResponse.json({ saved: true });
}