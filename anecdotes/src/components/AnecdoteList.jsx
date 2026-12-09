import { useFilteredAnecdotes, useAnecdoteActions } from '../store'

const AnecdoteList = () => {
  // El hook ya entrega la lista filtrada y ordenada por votos, sin mutar el store
  const anecdotes = useFilteredAnecdotes()
  const { vote } = useAnecdoteActions()

  return (
    <div>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
