import { useEffect } from 'react'
import { getTodos } from '../api/todosApi'
import { useTodoStore } from '../store/todoStore'

export function useTodos() {
  const { setTodos } = useTodoStore()

  useEffect(() => {
    getTodos()
      .then((data) => setTodos(data.todos || [], data.last_refreshed))
      .catch(() => {})
  }, [])
}

export function useTodoRefresh() {
  const { setTodos, setRefreshing, setRefreshMessage } = useTodoStore()

  const refresh = async () => {
    setRefreshing(true)
    setRefreshMessage('Reading documents…')

    try {
      const response = await fetch('/api/todos/refresh', { method: 'POST' })
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buf = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buf += decoder.decode(value, { stream: true })
        const lines = buf.split('\n')
        buf = lines.pop() ?? ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          try {
            const evt = JSON.parse(line.slice(6))
            if (evt.type === 'info') {
              setRefreshMessage(evt.message)
            } else if (evt.type === 'done') {
              setTodos(evt.todos || [], evt.last_refreshed)
              setRefreshMessage(evt.message)
            } else if (evt.type === 'error') {
              setRefreshMessage(`Error: ${evt.message}`)
            }
          } catch {
            // skip
          }
        }
      }
    } catch (err) {
      setRefreshMessage(`Failed: ${err.message}`)
    } finally {
      setRefreshing(false)
    }
  }

  return { refresh }
}
