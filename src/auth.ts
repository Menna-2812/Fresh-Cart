import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import {jwtDecode} from "jwt-decode";

// Define custom JWT type
interface MyJWT {
  token: string;
  id: string;
  name: string;
  email: string;
  role: string;
}

// Define custom User type
interface MyUser {
  token: string;
  id: string;
  name: string;
  email: string;
  role: string;
}

export const authOptions: AuthOptions = {
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        try {
          const response = await fetch(
            `https://ecommerce.routemisr.com/api/v1/auth/signin`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
              }),
            }
          );

          if (!response.ok) return null;

          const payload = await response.json();

          if (payload.message === "success" && payload.token) {
            const decoded = jwtDecode<{ id: string }>(payload.token);

            return {
              token: payload.token,
              id: decoded.id,
              name: payload.user?.name || "",
              email: payload.user?.email || "",
              role: payload.user?.role || "",
            } as MyUser;
          }

          return null;
        } catch (error) {
          console.error("Authorize error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const myUser = user as MyUser;
        token.token = myUser.token;
        token.id = myUser.id;
        token.name = myUser.name;
        token.email = myUser.email;
        token.role = myUser.role;
      }
      return token;
    },
    async session({ session, token }) {
      const myToken = token as unknown as MyJWT;

      if (myToken) {
        session.user = {
          token: myToken.token,
          id: myToken.id,
          name: myToken.name,
          email: myToken.email,
          role: myToken.role,
        };
      }

      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
