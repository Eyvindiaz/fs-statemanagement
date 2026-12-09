import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup, renderHook, act } from '@testing-library/react'
import AnecdoteList from './AnecdoteList'
import { useAnecdoteStore, useAnecdoteActions } from '../store'

vi.mock('../services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

// Desordenadas a propósito, para que el orden tenga algo que demostrar
const anecdotes = [
  { id: '5', content: 'Make it work, then make it fast', votes: 0 },
  { id: '4', content: 'There are two hard things in computer science', votes: 1 },
  { id: '3', content: 'Untested code is broken code', votes: 3 },
  { id: '2', content: 'Simplicity is the ultimate sophistication', votes: 5 },
  { id: '1', content: 'Real artists ship code', votes: 7 },
]

// Textos de las anécdotas en el orden en que aparecen en pantalla
const renderedContents = () =>
  screen.getAllByText(/^has \d+/).map((row) => row.previousSibling.textContent)

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes, filter: '' })
})

afterEach(() => {
  cleanup()
})

describe('<AnecdoteList />', () => {
  // 6.13
  it('receives the anecdotes from the store sorted by votes', () => {
    render(<AnecdoteList />)

    expect(renderedContents()).toEqual([
      'Real artists ship code',
      'Simplicity is the ultimate sophistication',
      'Untested code is broken code',
      'There are two hard things in computer science',
      'Make it work, then make it fast',
    ])
    // El arreglo del store no se reordenó
    expect(useAnecdoteStore.getState().anecdotes).toBe(anecdotes)
  })

  // 6.14
  it('receives only the anecdotes that match the filter, still sorted', () => {
    render(<AnecdoteList />)

    const { result } = renderHook(() => useAnecdoteActions())
    act(() => {
      result.current.setFilter('code')
    })

    expect(useAnecdoteStore.getState().filter).toBe('code')
    expect(renderedContents()).toEqual([
      'Real artists ship code',
      'Untested code is broken code',
    ])
    expect(screen.queryByText('Simplicity is the ultimate sophistication')).toBeNull()
  })
})
