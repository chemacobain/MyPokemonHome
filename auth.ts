import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" },
                email: { label: "Email", type: "email" } // Added email for sign up simulation
            },
            async authorize(credentials) {
                // Demo user or "Sign Up" simulation
                // In a real app, you'd check DB or create user here.
                // For now, we accept any credentials as valid.

                if (credentials?.username && credentials?.password) {
                    return {
                        id: "1",
                        name: credentials.username,
                        email: credentials.email || "user@example.com",
                    }
                }
                return null
            },
        }),
    ],
    pages: {
        signIn: "/login",
    },
    session: {
        strategy: "jwt",
    },
}
