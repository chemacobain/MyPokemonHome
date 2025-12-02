import Link from "next/link"
import LoginButton from "./LoginButton"

export default function Navbar() {
    return (
        <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
                            My Pokemon Home
                        </Link>
                    </div>
                    <div>
                        <LoginButton />
                    </div>
                </div>
            </div>
        </nav>
    )
}
