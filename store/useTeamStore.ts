
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Pokemon } from '@/lib/pokemon-types';

export interface Team {
    id: string;
    name: string;
    pokemons: Pokemon[];
}

interface TeamState {
    teams: Team[];
    activeTeamId: string;

    // Actions
    addPokemon: (pokemon: Pokemon) => void;
    removePokemon: (pokemonId: number, teamId?: string) => void;
    createTeam: (name: string) => void;
    deleteTeam: (id: string) => void;
    setActiveTeam: (id: string) => void;
    updateTeamName: (id: string, name: string) => void;
}

export const useTeamStore = create<TeamState>()(
    persist(
        (set, get) => ({
            teams: [
                {
                    id: 'default',
                    name: 'My Team',
                    pokemons: [],
                },
            ],
            activeTeamId: 'default',

            addPokemon: (pokemon) =>
                set((state) => {
                    const activeTeamIndex = state.teams.findIndex((t) => t.id === state.activeTeamId);
                    if (activeTeamIndex === -1) return state;

                    const activeTeam = state.teams[activeTeamIndex];

                    if (activeTeam.pokemons.length >= 6) {
                        return state;
                    }
                    // Prevent duplicates in the same team
                    if (activeTeam.pokemons.some((p) => p.id === pokemon.id)) {
                        return state;
                    }

                    const newTeams = [...state.teams];
                    newTeams[activeTeamIndex] = {
                        ...activeTeam,
                        pokemons: [...activeTeam.pokemons, pokemon],
                    };

                    return { teams: newTeams };
                }),

            removePokemon: (pokemonId, teamId) =>
                set((state) => {
                    const targetTeamId = teamId || state.activeTeamId;
                    const teamIndex = state.teams.findIndex((t) => t.id === targetTeamId);
                    if (teamIndex === -1) return state;

                    const newTeams = [...state.teams];
                    newTeams[teamIndex] = {
                        ...newTeams[teamIndex],
                        pokemons: newTeams[teamIndex].pokemons.filter((p) => p.id !== pokemonId),
                    };

                    return { teams: newTeams };
                }),

            createTeam: (name) =>
                set((state) => {
                    const newTeam: Team = {
                        id: crypto.randomUUID(),
                        name,
                        pokemons: [],
                    };
                    return {
                        teams: [...state.teams, newTeam],
                        activeTeamId: newTeam.id, // Switch to new team? Maybe optional. Let's switch.
                    };
                }),

            deleteTeam: (id) =>
                set((state) => {
                    if (state.teams.length <= 1) return state; // Prevent deleting last team

                    const newTeams = state.teams.filter((t) => t.id !== id);
                    // If we deleted the active team, switch to the first available
                    let newActiveId = state.activeTeamId;
                    if (id === state.activeTeamId) {
                        newActiveId = newTeams[0].id;
                    }

                    return {
                        teams: newTeams,
                        activeTeamId: newActiveId,
                    };
                }),

            setActiveTeam: (id) => set({ activeTeamId: id }),

            updateTeamName: (id, name) =>
                set((state) => ({
                    teams: state.teams.map((t) =>
                        t.id === id ? { ...t, name } : t
                    ),
                })),
        }),
        {
            name: 'pokemon-team-storage',
            version: 1,
            migrate: (persistedState: any, version) => {
                if (version === 0) {
                    // Migration from single team to multiple teams
                    return {
                        teams: [
                            {
                                id: 'default',
                                name: 'My Team',
                                pokemons: persistedState.team || [],
                            },
                        ],
                        activeTeamId: 'default',
                    };
                }
                return persistedState;
            },
        }
    )
);
