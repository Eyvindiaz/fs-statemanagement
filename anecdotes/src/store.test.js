import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import anecdoteService from './services/anecdotes'
import { useAnecdoteStore, useAnecdoteActions } from './store'

// El servicio se reemplaza por un mock: las pruebas nunca llaman al servidor real
vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

const backendAnecdotes = [
  { id: '1', content: 'Real artists ship code', votes: 7 },
  { id: '2', content: 'Simplicity is the ultimate sophistication', votes: 5 },
  { id: '3', content: 'Untested code is broken code', votes: 3 },
]

beforeEach(() => {
  vi.clearAllMocks()
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
})

describe('anecdote store', () => {
  // 6.12
  it('initializes with the anecdotes returned by the backend', async () => {
    anecdoteService.getAll.mockResolvedValue(backendAnecdotes)

    await useAnecdoteStore.getState().actions.initialize()

    expect(anecdoteService.getAll).toHaveBeenCalledTimes(1)
    expect(useAnecdoteStore.getState().anecdotes).toEqual(backendAnecdotes)
  })

  // 6.15
  it('voting increases the votes of an anecdote by one', async () => {
    useAnecdoteStore.setState({ anecdotes: backendAnecdotes })
    anecdoteService.update.mockImplementation(async (anecdote) => anecdote)

    const { result } = renderHook(() => useAnecdoteActions())
    await act(async () => {
      await result.current.vote('3')
    })

    const anecdotes = useAnecdoteStore.getState().anecdotes
    expect(anecdotes.find((a) => a.id === '3').votes).toBe(4)
    // Las demás no cambian
    expect(anecdotes.find((a) => a.id === '1').votes).toBe(7)
    expect(anecdotes.find((a) => a.id === '2').votes).toBe(5)
    // Al backend se envía la anécdota con el voto sumado
    expect(anecdoteService.update).toHaveBeenCalledWith({
      id: '3', content: 'Untested code is broken code', votes: 4,
    })
  })
})
