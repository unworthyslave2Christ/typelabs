import "./globals.css";
import Link from "next/link";
import { auth } from "@/auth";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-head" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono" });

export const metadata = { title: "TypeLabs: Learn TypeScript by Doing", description: "Short lessons, real code and instant feedback." };

export default async function Root({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <header className="top"><Link className="brand" href="/">TypeLabs</Link><nav style={{ display: "flex", gap: "1rem" }}><Link href="/pricing">Pricing</Link>{session ? <span>{session.user?.email}</span> : <Link href="/signin">Sign in</Link>}</nav></header>
        {children}
        <footer style={{ maxWidth: "46rem", margin: "0 auto", padding: "1rem 1.25rem", color: "var(--mute)", fontSize: 14 }}>
          TypeLabs is an independent project, not affiliated with or endorsed by Microsoft. TypeScript is a trademark of Microsoft Corporation.
        </footer>
      </body>
    </html>
  );
}
