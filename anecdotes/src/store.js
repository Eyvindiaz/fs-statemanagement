import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'
import anecdoteService from './services/anecdotes'

// Se exporta para que las pruebas puedan usar getState y setState
export const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set({ anecdotes })
    },
    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew(content)
      set((state) => ({ anecdotes: state.anecdotes.concat(newAnecdote) }))
    },
    vote: async (id) => {
      // Se actualiza primero el store, así dos clics seguidos suman bien,
      // y luego se guarda en el backend la versión ya votada
      set((state) => ({
        anecdotes: state.anecdotes.map((anecdote) =>
          anecdote.id === id ? { ...anecdote, votes: anecdote.votes + 1 } : anecdote
        ),
      }))
      const voted = get().anecdotes.find((anecdote) => anecdote.id === id)
      await anecdoteService.update(voted)
    },
    remove: async (id) => {
      await anecdoteService.remove(id)
      set((state) => ({
        anecdotes: state.anecdotes.filter((anecdote) => anecdote.id !== id),
      }))
    },
    setFilter: (filter) => set({ filter }),
  },
}))

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useFilter = () => useAnecdoteStore((state) => state.filter)

// Devuelve las anécdotas que contienen el filtro, ordenadas por votos.
// El selector crea un arreglo nuevo en cada llamada; useShallow compara sus elementos
// para que el componente no se vuelva a renderizar sin fin.
export const useFilteredAnecdotes = () =>
  useAnecdoteStore(
    useShallow((state) => {
      const filter = state.filter.toLowerCase()
      return state.anecdotes
        .filter((anecdote) => anecdote.content.toLowerCase().includes(filter))
        .toSorted((a, b) => b.votes - a.votes)
    })
  )

export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
