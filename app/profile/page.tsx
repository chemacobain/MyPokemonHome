"use client"

import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { useTeamStore } from "@/store/useTeamStore"
import PokemonCard from "@/components/PokemonCard"
import { useState } from "react"
import { Plus, Trash2, Edit2, Check, X } from "lucide-react"

export default function ProfilePage() {
    const { data: session, status } = useSession({
        required: true,
        onUnauthenticated() {
            redirect("/login")
        },
    })

    const {
        teams,
        activeTeamId,
        createTeam,
        deleteTeam,
        setActiveTeam,
        updateTeamName,
        removePokemon
    } = useTeamStore()

    const [isCreating, setIsCreating] = useState(false)
    const [newTeamName, setNewTeamName] = useState("")
    const [editingTeamId, setEditingTeamId] = useState<string | null>(null)
    const [editName, setEditName] = useState("")

    if (status === "loading") {
        return <div className="p-8 text-center">Loading...</div>
    }

    const handleCreateTeam = (e: React.FormEvent) => {
        e.preventDefault()
        if (newTeamName.trim()) {
            createTeam(newTeamName.trim())
            setNewTeamName("")
            setIsCreating(false)
        }
    }

    const startEditing = (id: string, currentName: string) => {
        setEditingTeamId(id)
        setEditName(currentName)
    }

    const saveTeamName = (id: string) => {
        if (editName.trim()) {
            updateTeamName(id, editName.trim())
            setEditingTeamId(null)
        }
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Welcome, {session?.user?.name}!
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Manage your Pokemon teams here.
                </p>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Your Teams
                </h2>
                <button
                    onClick={() => setIsCreating(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                    <Plus size={20} />
                    Create New Team
                </button>
            </div>

            {isCreating && (
                <div className="mb-8 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                    <form onSubmit={handleCreateTeam} className="flex gap-4 items-center">
                        <input
                            type="text"
                            value={newTeamName}
                            onChange={(e) => setNewTeamName(e.target.value)}
                            placeholder="Enter team name..."
                            className="flex-1 px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                        />
                        <button
                            type="submit"
                            disabled={!newTeamName.trim()}
                            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Create
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsCreating(false)}
                            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            )}

            <div className="space-y-12">
                {teams.map((team) => (
                    <div key={team.id} className={`border rounded-xl overflow-hidden ${team.id === activeTeamId ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-200 dark:border-gray-700'}`}>
                        <div className="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex flex-wrap gap-4 justify-between items-center">
                            <div className="flex items-center gap-4">
                                {editingTeamId === team.id ? (
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            className="px-2 py-1 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-800"
                                        />
                                        <button onClick={() => saveTeamName(team.id)} className="text-green-600 hover:text-green-700"><Check size={18} /></button>
                                        <button onClick={() => setEditingTeamId(null)} className="text-red-600 hover:text-red-700"><X size={18} /></button>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                            {team.name}
                                        </h3>
                                        <button
                                            onClick={() => startEditing(team.id, team.name)}
                                            className="text-gray-400 hover:text-blue-500 transition-colors"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                    </div>
                                )}
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    ({team.pokemons.length}/6 Pokemon)
                                </span>
                                {team.id === activeTeamId && (
                                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs font-medium rounded-full dark:bg-blue-900/30 dark:text-blue-300">
                                        Active
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                {team.id !== activeTeamId && (
                                    <button
                                        onClick={() => setActiveTeam(team.id)}
                                        className="text-sm px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        Set as Active
                                    </button>
                                )}
                                <button
                                    onClick={() => {
                                        if (confirm('Are you sure you want to delete this team?')) {
                                            deleteTeam(team.id)
                                        }
                                    }}
                                    disabled={teams.length <= 1}
                                    className="text-red-500 hover:text-red-700 p-2 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    title="Delete Team"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="p-6">
                            {team.pokemons.length === 0 ? (
                                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                    No Pokemon in this team yet.
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {team.pokemons.map((pokemon) => (
                                        <PokemonCard
                                            key={pokemon.id}
                                            pokemon={pokemon}
                                            onRemove={() => removePokemon(pokemon.id, team.id)}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
