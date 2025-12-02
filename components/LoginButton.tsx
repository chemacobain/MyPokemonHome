"use client"

import { signIn, signOut, useSession } from "next-auth/react"
import Link from "next/link"

export default function LoginButton() {
    const { data: session } = useSession()

    if (session) {
        return (
            <div className="flex items-center gap-4">
                <Link href="/profile" className="text-sm font-medium hover:text-blue-500">
                    Profile
                </Link>
                <button
                    onClick={() => signOut()}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors"
                >
                    Sign Out
                </button>
            </div>
        )
    }

    return (
        <button
            onClick={() => signIn()}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 transition-colors"
        >
            Sign In
        </button>
    )
}
