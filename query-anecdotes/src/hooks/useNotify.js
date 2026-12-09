import { useContext } from 'react'
import NotificationContext from '../NotificationContext'

// Los componentes usan estos hooks en vez de llamar a useContext directamente
export const useNotify = () => useContext(NotificationContext).notify

export const useNotificationValue = () => useContext(NotificationContext).notification
