import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, createAnecdote, updateAnecdote } from '../requests'
import { useNotify } from './useNotify'

const queryKey = ['anecdotes']

// Reúne todo el código de TanStack Query de la app
export const useAnecdotes = () => {
  const queryClient = useQueryClient()
  const notify = useNotify()

  const result = useQuery({
    queryKey,
    queryFn: getAnecdotes,
    // Sin reintentos: si el servidor no responde se muestra el error de una vez
    retry: false,
    refetchOnWindowFocus: false,
  })

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(queryKey) ?? []
      queryClient.setQueryData(queryKey, anecdotes.concat(newAnecdote))
      notify(`anecdote '${newAnecdote.content}' created`)
    },
    // Si el servidor rechaza la anécdota (por ejemplo, muy corta), se muestra su mensaje
    onError: (error) => {
      notify(`error: ${error.message}`)
    },
  })

  const voteMutation = useMutation({
    // onMutate corre antes que mutationFn: el voto se suma de inmediato en la caché,
    // así dos clics seguidos parten del valor ya actualizado
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey })
      queryClient.setQueryData(queryKey, (anecdotes) =>
        anecdotes.map((a) => (a.id === id ? { ...a, votes: a.votes + 1 } : a))
      )
    },
    mutationFn: (id) => {
      const voted = queryClient.getQueryData(queryKey).find((a) => a.id === id)
      return updateAnecdote(voted)
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKey, (anecdotes) =>
        anecdotes.map((a) => (a.id === updated.id ? updated : a))
      )
      notify(`anecdote '${updated.content}' voted`)
    },
  })

  return {
    anecdotes: result.data ?? [],
    isPending: result.isPending,
    isError: result.isError,
    addAnecdote: (content, options) => newAnecdoteMutation.mutate(content, options),
    voteAnecdote: (anecdote, options) => voteMutation.mutate(anecdote.id, options),
  }
}
