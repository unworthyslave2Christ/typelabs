import { notFound } from "next/navigation";
import Link from "next/link";
import { lessons } from "@/lib/lessons";
import ExerciseBox from "@/components/Exercise";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const lesson = lessons.find(l => l.slug === slug);
  if (!lesson) notFound();
  const id = ((await auth())?.user as any)?.id as string | undefined;
  const user = id ? await prisma.user.findUnique({ where: { id }, select: { isPro: true } }) : null;
  if (!lesson.free && !user?.isPro)
    return <main><h1>{lesson.title}</h1><p>This lab is part of Pro.</p><Link href={id ? "/pricing" : "/signin"}> {id ? "See plans" : "Sign in to upgrade"}</Link></main>;
  const i = lessons.indexOf(lesson), next = lessons[i + 1];
  return (
    <main>
      <h1>{lesson.title}</h1>
      <p>{lesson.intro ?? ""}</p>
      <pre>{lesson.codeExample}</pre>
      <ExerciseBox lesson={lesson} key={lesson.slug} />
      {next && <p><Link href={`/learn/${next.slug}`}>Next: {next.title}</Link></p>}
    </main>
  );
}
