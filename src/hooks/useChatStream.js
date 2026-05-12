import { v4 as uuidv4 } from 'uuid'
import { useChatStore } from '../store/chatStore'
import { useGraphStore } from '../store/graphStore'
import { getGraph } from '../api/graphApi'

export function useChatStream() {
  const {
    messages,
    useRefactoredDocs,
    referGraph,
    addMessage,
    appendToken,
    setStreaming,
    setMessageError,
    setPendingProposal,
  } = useChatStore()
  const setGraph = useGraphStore((s) => s.setGraph)

  const send = async (text) => {
    const userMsg = { id: uuidv4(), role: 'user', content: text }
    addMessage(userMsg)

    const assistantId = uuidv4()
    addMessage({ id: assistantId, role: 'assistant', content: '', isError: false })
    setStreaming(true)

    const history = [...messages, userMsg].map(({ id, role, content }) => ({
      id,
      role,
      content,
    }))

    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history,
          use_refactored_docs: useRefactoredDocs,
          refer_graph: referGraph,
        }),
      })

      if (!response.ok) {
        const text = await response.text().catch(() => 'Unknown error')
        setMessageError(assistantId, `Server error ${response.status}: ${text}`)
        return
      }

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
            const chunk = JSON.parse(line.slice(6))

            if (chunk.type === 'token') {
              appendToken(assistantId, chunk.content)
            } else if (chunk.type === 'error') {
              // Replace the assistant placeholder with the error
              setMessageError(assistantId, chunk.message)
            } else if (chunk.type === 'graph_proposal' && chunk.proposal) {
              setPendingProposal(chunk.proposal)
            } else if (chunk.type === 'done') {
              getGraph().then(setGraph).catch(() => {})
            }
          } catch {
            // skip malformed SSE lines
          }
        }
      }
    } catch (err) {
      // Network-level failure
      setMessageError(
        assistantId,
        err instanceof TypeError && err.message.includes('fetch')
          ? 'Cannot reach the backend. Is the API server running on port 8000?'
          : `Request failed: ${err.message || err}`
      )
    } finally {
      setStreaming(false)
    }
  }

  return { send }
}
