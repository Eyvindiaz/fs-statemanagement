const Notification = () => {
  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 5,
  }

  // Las notificaciones llegan en el ejercicio 6.20; por ahora no hay mensaje
  const message = null

  if (!message) return null

  return <div data-testid="notification" style={style}>{message}</div>
}

export default Notification
