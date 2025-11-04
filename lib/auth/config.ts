/**
 * NextAuth.js configuration for secure authentication
 */

import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { env } from "@/env.mjs"

// In a production environment, you would validate against your user database
// For this demo, we'll use environment variables for simplicity
const DEMO_USERNAME = process.env.ADMIN_USERNAME || "admin@cmgpro.com"
const DEMO_PASSWORD = process.env.ADMIN_PASSWORD || "demo123"

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "admin@cmgpro.com",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        // In production, verify against your database
        if (
          credentials?.email === DEMO_USERNAME &&
          credentials?.password === DEMO_PASSWORD
        ) {
          return {
            id: "1",
            email: credentials.email,
            name: "Admin User",
          }
        }

        return null
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.email = user.email
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.email = token.email as string
      }
      return session
    },
  },
}
