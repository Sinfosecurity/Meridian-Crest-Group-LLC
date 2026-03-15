import { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

// ─── Types ──────────────────────────────────────────────────────────────────
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      role: "admin" | "client" | "viewer";
      company?: string;
    };
  }
  interface User {
    id: string;
    role: "admin" | "client" | "viewer";
    company?: string;
  }
}

// ─── Placeholder DB lookup (replace with real DB query) ────────────────────
async function getUserByEmail(email: string) {
  // TODO: Replace with actual database query
  // e.g. await prisma.user.findUnique({ where: { email } })
  const demoUsersEnabled =
    process.env.PORTAL_DEMO_USERS_ENABLED === "true" &&
    (process.env.NODE_ENV !== "production" || process.env.PORTAL_DEMO_USERS_IN_PROD === "true");

  // If demo users are disabled, do not authenticate against hardcoded credentials.
  // This prevents shipping known demo passwords to production.
  if (!demoUsersEnabled) return null;

  const DEMO_USERS = [
    {
      id: "1",
      name: "Portal Admin",
      email: "admin@meridiancrestgroup.com",
      // bcrypt hash of "admin123" — change this immediately in production
      password: "$2a$12$LKpO.BtVGlF8gXK2gBOB2.dQJq.0b6gHZU2j3dGJvYLPjg1k6i5C.",
      role: "admin" as const,
      company: "Meridian Crest Group",
    },
    {
      id: "2",
      name: "Demo Client",
      email: "client@example.com",
      // bcrypt hash of "client123"
      password: "$2a$12$LKpO.BtVGlF8gXK2gBOB2.dQJq.0b6gHZU2j3dGJvYLPjg1k6i5C.",
      role: "client" as const,
      company: "Acme Corp",
    },
  ];
  return DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}

// ─── Auth Options ───────────────────────────────────────────────────────────
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email:    { label: "Email",    type: "email"    },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await getUserByEmail(credentials.email);
        if (!user) return null;

        const passwordMatch = await bcrypt.compare(credentials.password, user.password);
        if (!passwordMatch) return null;

        return {
          id:      user.id,
          name:    user.name,
          email:   user.email,
          role:    user.role,
          company: user.company,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id      = user.id;
        token.role    = user.role;
        token.company = user.company;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id      = token.id as string;
        session.user.role    = token.role as "admin" | "client" | "viewer";
        session.user.company = token.company as string | undefined;
      }
      return session;
    },
  },

  pages: {
    signIn:  "/portal/login",
    signOut: "/portal/login",
    error:   "/portal/login",
  },

  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8 hours
  },

  secret: process.env.NEXTAUTH_SECRET,

  // Prevent session info leaking in error messages
  debug: process.env.NODE_ENV === "development",
};
