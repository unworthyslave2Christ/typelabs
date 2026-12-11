import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/signin" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(c) {
        const user = await prisma.user.findUnique({ where: { email: String(c?.email).toLowerCase() } });
        if (!user || !(await bcrypt.compare(String(c?.password), user.password))) return null;
        return { id: user.id, email: user.email };
      },
    }),
  ],
  callbacks: {
    jwt: ({ token, user }) => { if (user) token.uid = user.id; return token; },
    session: ({ session, token }) => { (session.user as any).id = token.uid; return session; },
  },
});
