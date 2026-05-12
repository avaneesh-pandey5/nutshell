import { useAppStore } from '../store/appStore'

export function useRefactorStream() {
  const { setRefactorRunning, addRefactorEvent, clearRefactorEvents } = useAppStore()

  const run = async () => {
    setRefactorRunning(true)
    clearRefactorEvents()

    try {
      const response = await fetch('/api/refactor/run', { method: 'POST' })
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
            addRefactorEvent(evt)
          } catch {
            // skip malformed
          }
        }
      }
    } catch (err) {
      addRefactorEvent({ type: 'error', message: String(err) })
    } finally {
      setRefactorRunning(false)
    }
  }

  return { run }
}
