import { AuthOptions, User } from 'next-auth';
import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

export const authOptions: AuthOptions = {
    pages: {
        signIn: "/login"
    },
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" }
            },
            authorize: async function (credentials) {
                try {
                    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
                        method: 'POST',
                        body: JSON.stringify({
                            email: credentials?.email,
                            password: credentials?.password
                        }),
                        headers: { "Content-Type": "application/json" }
                    });

                    const payload = await response.json();
                    console.log("API payload:", payload);

                    if (payload.message === 'success' && payload.token) {
                        const { id }: { id: string } = jwtDecode(payload.token)
                        return {
                            token: payload.token,
                            user: {
                                id: id,
                                name: payload.user?.name || "",
                                email: payload.user?.email || "",
                                role: payload.user?.role || "",
                            },
                        } as unknown as User; 
                    }

                    throw new Error(payload.message || "Failed to Login")
                }
                catch (error) {
                    console.error("Authorize error:", error);
                    return null;
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.user = user?.user
                token.token = user?.token
            }
            return token
        },
        async session({ session, token }) {
            if(token){
                session.user = token?.user
            }
            return session
        },
    }
}
