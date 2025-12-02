import { useState, useEffect, useRef } from 'react';
import { Search, Loader2, Plus } from 'lucide-react';
import { fetchPokemon, fetchAllPokemonNames } from '@/lib/poke-api';
import { useTeamStore } from '@/store/useTeamStore';

export default function SearchInput() {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [allPokemonNames, setAllPokemonNames] = useState<string[]>([]);
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const wrapperRef = useRef<HTMLDivElement>(null);
    const { teams, activeTeamId, addPokemon } = useTeamStore();
    const activeTeam = teams.find(t => t.id === activeTeamId);
    const team = activeTeam?.pokemons || [];

    useEffect(() => {
        const loadNames = async () => {
            const names = await fetchAllPokemonNames();
            setAllPokemonNames(names);
        };
        loadNames();

        // Click outside handler
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (query.length > 1 && allPokemonNames.length > 0) {
            const filtered = allPokemonNames
                .filter(name => name.toLowerCase().includes(query.toLowerCase()))
                .slice(0, 5); // Limit to 5 suggestions
            setSuggestions(filtered);
            setShowSuggestions(true);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }, [query, allPokemonNames]);

    const handleSearch = async (e?: React.FormEvent, specificName?: string) => {
        if (e) e.preventDefault();
        const nameToSearch = specificName || query;

        if (!nameToSearch.trim()) return;

        if (team.length >= 6) {
            setError('Your team is full! Remove a Pokémon to add more.');
            return;
        }

        setLoading(true);
        setError('');
        setShowSuggestions(false);

        try {
            const pokemon = await fetchPokemon(nameToSearch.trim());

            if (!pokemon) {
                setError('Pokémon not found. Please check the spelling.');
            } else {
                // Check for duplicates
                if (team.some(p => p.id === pokemon.id)) {
                    setError(`${pokemon.name} is already in your team!`);
                } else {
                    addPokemon(pokemon);
                    setQuery('');
                }
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSuggestionClick = (name: string) => {
        setQuery(name);
        handleSearch(undefined, name);
    };

    return (
        <div className="w-full max-w-2xl mx-auto mb-12" ref={wrapperRef}>
            <form onSubmit={handleSearch} className="relative">
                <div className="relative flex items-center">
                    <Search className="absolute left-4 text-gray-400" size={20} />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setError('');
                        }}
                        onFocus={() => {
                            if (query.length > 1) setShowSuggestions(true);
                        }}
                        placeholder={`Search & add to "${activeTeam?.name || 'Team'}"...`}
                        className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-lg"
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={loading || !query.trim()}
                        className="absolute right-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <>
                                <Plus size={20} />
                                <span className="hidden sm:inline">Add</span>
                            </>
                        )}
                    </button>
                </div>

                {/* Suggestions Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
                        {suggestions.map((name) => (
                            <button
                                key={name}
                                type="button"
                                onClick={() => handleSuggestionClick(name)}
                                className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-200 capitalize transition-colors flex items-center gap-2"
                            >
                                <Search size={14} className="text-gray-400" />
                                {name}
                            </button>
                        ))}
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg border border-red-100 dark:border-red-900/50 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        {error}
                    </div>
                )}

                {/* Team Count Indicator */}
                <div className="absolute -top-8 right-0 text-sm font-medium text-gray-500 dark:text-gray-400">
                    {activeTeam?.name}: <span className={team.length === 6 ? 'text-red-500' : 'text-blue-500'}>{team.length}</span>/6
                </div>
            </form>
        </div>
    );
}
