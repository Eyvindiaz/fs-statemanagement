import { createContext, useReducer, useRef } from 'react'

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SET':
      return action.payload
    case 'CLEAR':
      return null
    default:
      return state
  }
}

const NotificationContext = createContext()

export const NotificationContextProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(notificationReducer, null)
  const timeoutRef = useRef(null)

  // Muestra el mensaje y lo borra a los segundos indicados.
  // Si llega otro mensaje antes, se reinicia el temporizador.
  const notify = (message, seconds = 5) => {
    clearTimeout(timeoutRef.current)
    dispatch({ type: 'SET', payload: message })
    timeoutRef.current = setTimeout(() => dispatch({ type: 'CLEAR' }), seconds * 1000)
  }

  return (
    <NotificationContext.Provider value={{ notification, notify }}>
      {children}
    </NotificationContext.Provider>
  )
}

export default NotificationContext
