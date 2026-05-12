import { useRef, useState } from 'react'
import { useChatStore } from '../../store/chatStore'
import { useChatStream } from '../../hooks/useChatStream'

export default function ChatInput() {
  const [text, setText] = useState('')
  const { isStreaming } = useChatStore()
  const { send } = useChatStream()
  const textareaRef = useRef()

  const submit = () => {
    const msg = text.trim()
    if (!msg || isStreaming) return
    setText('')
    send(msg)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="p-3 border-t border-gray-800">
      <div className="flex items-end gap-2 bg-gray-800 rounded-xl px-3 py-2">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Message…"
          disabled={isStreaming}
          rows={1}
          className="flex-1 bg-transparent text-sm text-gray-100 placeholder-gray-500 resize-none focus:outline-none min-h-5 max-h-32 overflow-y-auto disabled:opacity-50"
          style={{ fieldSizing: 'content' }}
        />
        <button
          onClick={submit}
          disabled={!text.trim() || isStreaming}
          className="w-7 h-7 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
      <p className="text-[10px] text-gray-600 mt-1 text-center">Enter to send · Shift+Enter for newline</p>
    </div>
  )
}
