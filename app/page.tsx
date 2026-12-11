import Link from "next/link";
import { lessons } from "@/lib/lessons";
export default function Home() {
  return (
    <main>
      <h1>Learn TypeScript by doing.</h1>
      <p>Read a few lines, then fix or write a few lines of real code. You get feedback straight away.</p>
      <pre>{`const total: number = "12"; // Error: string is not a number`}</pre>
      <h2>Labs</h2>
      <ul className="toc">
        {lessons.map((l) => (
          <li key={l.slug}><Link href={`/learn/${l.slug}`}>{l.title}</Link><span>{l.free ? "Free" : "Pro"}</span></li>
        ))}
      </ul>
    </main>
  );
}
