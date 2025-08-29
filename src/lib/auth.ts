import { AuthConfig } from "@auth/core/types";
import NextAuth from "next-auth";
import Credentials from "@auth/core/providers/credentials";
import bcrypt from "bcrypt";
import {PrismaClient}  from "@prisma/client";

declare module "@auth/core/types" {
  interface User {
    role?: string;
  }
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
    };
  }
}

const prisma = new PrismaClient();

export const authConfig: AuthConfig = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) {
            return null;
          }

          console.log('Login attempt for:', credentials.email);
          
          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
          });

          if (!user) {
            console.log('User not found');
            return null;
          }

          const passwordMatch = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!passwordMatch) {
            console.log('Password mismatch');
            return null;
          }

          console.log('Successful login with role:', user.role);
          
          return {
            id: user.id,
            email: user.email,
            name: user.firstName,
            role: user.role?.toUpperCase(), // Normalize role case
          };
        } catch (error) {
          console.error("Authorization error:", error);
          return null;
        } finally {
          await prisma.$disconnect();
        }
      },
    }),
  ],
  session: { 
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60, // 24 hours
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = user.role?.toUpperCase(); // Ensure uppercase consistency
      }
      return token;
    },
    async session({ session, token }) {
      session.user = {
        id: token.id as string,
        email: token.email as string,
        name: token.name as string,
        role: (token.role as string)?.toUpperCase(), // Ensure uppercase consistency
      };
      console.log('Session created with role:', session.user.role); // Debug
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  trustHost: true,
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);