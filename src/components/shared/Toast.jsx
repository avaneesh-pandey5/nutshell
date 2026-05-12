import { useEffect } from 'react'
import { useAppStore } from '../../store/appStore'

const colours = {
  info: 'bg-gray-800 border-gray-600 text-gray-200',
  error: 'bg-red-900/80 border-red-700 text-red-200',
  success: 'bg-green-900/80 border-green-700 text-green-200',
}

export default function ToastContainer() {
  const { notifications, dismissNotification } = useAppStore()

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {notifications.map((n) => (
        <Toast key={n.id} notification={n} onDismiss={dismissNotification} />
      ))}
    </div>
  )
}

function Toast({ notification: n, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(n.id), 4000)
    return () => clearTimeout(t)
  }, [n.id])

  return (
    <div className={`pointer-events-auto border rounded-lg px-4 py-2 text-sm shadow-lg ${colours[n.type] || colours.info}`}>
      {n.msg}
    </div>
  )
}
