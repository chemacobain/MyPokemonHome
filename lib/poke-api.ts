import { Pokemon } from './pokemon-types';

const BASE_URL = 'https://pokeapi.co/api/v2';

export async function fetchPokemon(name: string): Promise<Pokemon | null> {
    try {
        const response = await fetch(`${BASE_URL}/pokemon/${name.toLowerCase()}`);
        if (!response.ok) {
            return null;
        }
        const data = await response.json();

        // Extract relevant data
        const types = data.types.map((t: any) => t.type.name);

        // Get 4 random moves or first 4
        // Get 4 random moves or first 4
        const selectedMoves = data.moves.slice(0, 4);

        const moves = await Promise.all(
            selectedMoves.map(async (m: any) => {
                try {
                    const moveResponse = await fetch(m.move.url);
                    if (!moveResponse.ok) return { name: m.move.name, type: 'normal' }; // Fallback
                    const moveData = await moveResponse.json();
                    return {
                        name: m.move.name,
                        type: moveData.type.name
                    };
                } catch (e) {
                    return { name: m.move.name, type: 'normal' }; // Fallback
                }
            })
        );

        return {
            id: data.id,
            name: data.name,
            sprites: {
                front_default: data.sprites.front_default,
                other: {
                    'official-artwork': {
                        front_default: data.sprites.other['official-artwork'].front_default,
                    },
                },
            },
            types,
            moves,
            stats: data.stats.map((s: any) => ({
                name: s.stat.name,
                value: s.base_stat,
            })),
        };
    } catch (error) {
        console.error('Error fetching pokemon:', error);
        return null;
    }
}

export async function fetchAllPokemonNames(): Promise<string[]> {
    try {
        const response = await fetch(`${BASE_URL}/pokemon?limit=2000`);
        if (!response.ok) {
            return [];
        }
        const data = await response.json();
        return data.results.map((p: any) => p.name);
    } catch (error) {
        console.error('Error fetching pokemon names:', error);
        return [];
    }
}
