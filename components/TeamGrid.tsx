import { useTeamStore } from '@/store/useTeamStore';
import PokemonCard from './PokemonCard';

export default function TeamGrid() {
    const { teams, activeTeamId } = useTeamStore();
    const activeTeam = teams.find(t => t.id === activeTeamId);
    const team = activeTeam?.pokemons || [];

    if (team.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/50">
                <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-3xl">
                    🔍
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Your team is empty
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                    Search for Pokémon above to add them to your dream team.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((pokemon) => (
                <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
        </div>
    );
}
