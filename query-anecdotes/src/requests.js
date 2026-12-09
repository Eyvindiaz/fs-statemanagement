const baseUrl = 'http://localhost:3001/anecdotes'

// fetch no lanza error con 4xx/5xx; se revisa response.ok y se usa
// el mensaje de error que manda el servidor si lo hay
const parseResponse = async (response, fallbackMessage) => {
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error ?? `${fallbackMessage} (status ${response.status})`)
  }
  return response.json()
}

export const getAnecdotes = async () => {
  const response = await fetch(baseUrl)
  return parseResponse(response, 'Failed to fetch anecdotes')
}

export const createAnecdote = async (content) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, votes: 0 }),
  })
  return parseResponse(response, 'Failed to create anecdote')
}

export const updateAnecdote = async (anecdote) => {
  const response = await fetch(`${baseUrl}/${anecdote.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(anecdote),
  })
  return parseResponse(response, 'Failed to update anecdote')
}
