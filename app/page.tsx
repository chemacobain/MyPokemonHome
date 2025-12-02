'use client';

import SearchInput from '@/components/SearchInput';
import TeamGrid from '@/components/TeamGrid';

export default function Home() {
    return (
        <main className="min-h-screen p-6 sm:p-12 lg:p-24 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16 space-y-4">
                <h1 className="text-5xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent pb-2">
                    MyPokemonHome
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    Build your ultimate dream team. Analyze strengths, weaknesses, and create the perfect strategy.
                </p>
            </div>

            {/* Search Section */}
            <SearchInput />

            {/* Team Grid */}
            <TeamGrid />
        </main>
    );
}
