import { Pokemon, TYPE_COLORS, calculateWeaknesses, calculateStrengths } from '@/lib/pokemon-types';
import { useTeamStore } from '@/store/useTeamStore';
import { X, ShieldAlert, Swords } from 'lucide-react';
import TypeIcon from './TypeIcon';

interface PokemonCardProps {
    pokemon: Pokemon;
    onRemove?: () => void;
}

export default function PokemonCard({ pokemon, onRemove }: PokemonCardProps) {
    const removePokemon = useTeamStore((state) => state.removePokemon);
    const weaknesses = calculateWeaknesses(pokemon.types);
    const strengths = calculateStrengths(pokemon.types);

    const handleRemove = () => {
        if (onRemove) {
            onRemove();
        } else {
            removePokemon(pokemon.id);
        }
    };

    return (
        <div className="relative group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
            {/* Delete Button */}
            <button
                onClick={handleRemove}
                className="absolute top-2 right-2 p-1.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-red-200 dark:hover:bg-red-900/50"
                aria-label="Remove Pokemon"
            >
                <X size={16} />
            </button>

            {/* Header / Sprite */}
            <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
                <img
                    src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
                    alt={pokemon.name}
                    className="w-40 h-40 object-contain drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute bottom-2 left-4 text-4xl font-bold text-gray-200 dark:text-gray-700 select-none">
                    #{pokemon.id.toString().padStart(3, '0')}
                </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold capitalize text-gray-900 dark:text-white">
                        {pokemon.name}
                    </h3>
                    <div className="flex gap-1">
                        {pokemon.types.map((type) => (
                            <span
                                key={type}
                                className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold text-white uppercase tracking-wider ${TYPE_COLORS[type.toLowerCase()] || 'bg-gray-500'}`}
                            >
                                <TypeIcon type={type} className="w-3 h-3" />
                                {type}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Moves */}
                <div>
                    <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                        Top Moves
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                        {pokemon.moves.map((move) => (
                            <div
                                key={move.name}
                                className="flex items-center gap-2 px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-700 dark:text-gray-300 capitalize truncate"
                            >
                                <TypeIcon type={move.type} className="w-3 h-3 flex-shrink-0" />
                                <span className="truncate">{move.name.replace('-', ' ')}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weaknesses */}
                <div>
                    <div className="flex items-center gap-1 mb-2 text-red-500 dark:text-red-400">
                        <ShieldAlert size={14} />
                        <h4 className="text-xs font-semibold uppercase tracking-wider">
                            Weaknesses
                        </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {weaknesses.map((type) => (
                            <div
                                key={type}
                                className={`p-1 rounded-full ${TYPE_COLORS[type.toLowerCase()] || 'bg-gray-500'}`}
                                title={type}
                            >
                                <TypeIcon type={type} className="w-4 h-4" />
                            </div>
                        ))}
                    </div>

                    {/* Effectiveness */}
                    <div>
                        <div className="flex items-center gap-1 mb-2 text-green-500 dark:text-green-400">
                            <Swords size={14} />
                            <h4 className="text-xs font-semibold uppercase tracking-wider">
                                Strong Against
                            </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {strengths.map((type) => (
                                <div
                                    key={type}
                                    className={`p-1 rounded-full ${TYPE_COLORS[type.toLowerCase()] || 'bg-gray-500'}`}
                                    title={type}
                                >
                                    <TypeIcon type={type} className="w-4 h-4" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
