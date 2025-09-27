import NextAuth, { DefaultSession, DefaultUser, JWT as DefaultJWT } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      token: string;
      id: string;
      name: string;
      email: string;
      role: string;
    };
  }

  interface User extends DefaultUser {
    token: string;
    id: string;
    role: string;
  }

  interface JWT extends DefaultJWT {
    token: string;
    id: string;
    name: string;
    email: string;
    role: string;
  }
}
