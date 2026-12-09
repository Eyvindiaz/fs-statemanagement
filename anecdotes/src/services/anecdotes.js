const baseUrl = 'http://localhost:3001/anecdotes'

// fetch no lanza error con 4xx/5xx, así que se revisa response.ok a mano
const handleResponse = async (response, action) => {
  if (!response.ok) {
    throw new Error(`Failed to ${action} (status ${response.status})`)
  }
  return response.json()
}

const getAll = async () => {
  const response = await fetch(baseUrl)
  return handleResponse(response, 'fetch anecdotes')
}

const createNew = async (content) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, votes: 0 }),
  })
  return handleResponse(response, 'create anecdote')
}

const update = async (anecdote) => {
  const response = await fetch(`${baseUrl}/${anecdote.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(anecdote),
  })
  return handleResponse(response, 'update anecdote')
}

const remove = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, { method: 'DELETE' })
  if (!response.ok) {
    throw new Error(`Failed to delete anecdote (status ${response.status})`)
  }
}

export default { getAll, createNew, update, remove }
