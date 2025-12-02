export interface Pokemon {
    id: number;
    name: string;
    sprites: {
        front_default: string;
        other: {
            'official-artwork': {
                front_default: string;
            };
        };
    };
    types: string[];
    moves: {
        name: string;
        type: string;
    }[];
    stats: {
        name: string;
        value: number;
    }[];
}

export const TYPE_COLORS: Record<string, string> = {
    normal: 'bg-gray-400',
    fire: 'bg-red-500',
    water: 'bg-blue-500',
    electric: 'bg-yellow-400',
    grass: 'bg-green-500',
    ice: 'bg-cyan-300',
    fighting: 'bg-red-700',
    poison: 'bg-purple-500',
    ground: 'bg-yellow-600',
    flying: 'bg-indigo-400',
    psychic: 'bg-pink-500',
    bug: 'bg-lime-500',
    rock: 'bg-yellow-800',
    ghost: 'bg-purple-700',
    dragon: 'bg-indigo-600',
    steel: 'bg-gray-500',
    dark: 'bg-gray-800',
    fairy: 'bg-pink-300',
};

const TYPE_EFFECTIVENESS: Record<string, { weak: string[]; strong: string[] }> = {
    normal: { weak: ['fighting'], strong: [] },
    fire: { weak: ['water', 'ground', 'rock'], strong: ['grass', 'ice', 'bug', 'steel'] },
    water: { weak: ['electric', 'grass'], strong: ['fire', 'ground', 'rock'] },
    electric: { weak: ['ground'], strong: ['water', 'flying'] },
    grass: { weak: ['fire', 'ice', 'poison', 'flying', 'bug'], strong: ['water', 'ground', 'rock'] },
    ice: { weak: ['fire', 'fighting', 'rock', 'steel'], strong: ['grass', 'ground', 'flying', 'dragon'] },
    fighting: { weak: ['flying', 'psychic', 'fairy'], strong: ['normal', 'ice', 'rock', 'dark', 'steel'] },
    poison: { weak: ['ground', 'psychic'], strong: ['grass', 'fairy'] },
    ground: { weak: ['water', 'grass', 'ice'], strong: ['fire', 'electric', 'poison', 'rock', 'steel'] },
    flying: { weak: ['electric', 'ice', 'rock'], strong: ['grass', 'fighting', 'bug'] },
    psychic: { weak: ['bug', 'ghost', 'dark'], strong: ['fighting', 'poison'] },
    bug: { weak: ['fire', 'flying', 'rock'], strong: ['grass', 'psychic', 'dark'] },
    rock: { weak: ['water', 'grass', 'fighting', 'ground', 'steel'], strong: ['fire', 'ice', 'flying', 'bug'] },
    ghost: { weak: ['ghost', 'dark'], strong: ['psychic', 'ghost'] },
    dragon: { weak: ['ice', 'dragon', 'fairy'], strong: ['dragon'] },
    steel: { weak: ['fire', 'fighting', 'ground'], strong: ['ice', 'rock', 'fairy'] },
    dark: { weak: ['fighting', 'bug', 'fairy'], strong: ['psychic', 'ghost'] },
    fairy: { weak: ['poison', 'steel'], strong: ['fighting', 'dragon', 'dark'] },
};

export function calculateWeaknesses(types: string[]): string[] {
    const weaknesses = new Set<string>();

    types.forEach((type) => {
        const typeData = TYPE_EFFECTIVENESS[type.toLowerCase()];
        if (typeData) {
            typeData.weak.forEach((weakness) => weaknesses.add(weakness));
        }
    });

    return Array.from(weaknesses);
}

export function calculateStrengths(types: string[]): string[] {
    const strengths = new Set<string>();

    types.forEach((type) => {
        const typeData = TYPE_EFFECTIVENESS[type.toLowerCase()];
        if (typeData) {
            typeData.strong.forEach((strength) => strengths.add(strength));
        }
    });

    return Array.from(strengths);
}
