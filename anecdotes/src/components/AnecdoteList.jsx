import { useFilteredAnecdotes, useAnecdoteActions } from '../store'
import { useNotificationActions } from '../notificationStore'

const AnecdoteList = () => {
  // El hook ya entrega la lista filtrada y ordenada por votos, sin mutar el store
  const anecdotes = useFilteredAnecdotes()
  const { vote, remove } = useAnecdoteActions()
  const { showNotification } = useNotificationActions()

  const handleVote = async (anecdote) => {
    await vote(anecdote.id)
    showNotification(`you voted '${anecdote.content}'`)
  }

  return (
    <div>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
            {/* Solo se puede borrar una anécdota que nadie ha votado */}
            {anecdote.votes === 0 && (
              <button onClick={() => remove(anecdote.id)}>delete</button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
