import { create } from 'zustand'

// Store aparte solo para la notificación
const useNotificationStore = create((set, get) => ({
  message: null,
  timeoutId: null,
  actions: {
    // Muestra el mensaje y lo borra después de los segundos indicados.
    // Si llega otro mensaje antes, se cancela el temporizador anterior.
    showNotification: (message, seconds = 5) => {
      clearTimeout(get().timeoutId)
      const timeoutId = setTimeout(() => set({ message: null, timeoutId: null }), seconds * 1000)
      set({ message, timeoutId })
    },
  },
}))

export const useNotification = () => useNotificationStore((state) => state.message)
export const useNotificationActions = () => useNotificationStore((state) => state.actions)
