import { useEffect, useRef } from 'react'
import { useChatStore } from '../../store/chatStore'
import MessageBubble from './MessageBubble'
import Spinner from '../shared/Spinner'

export default function ChatMessages() {
  const { messages, isStreaming } = useChatStore()
  const bottomRef = useRef()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isStreaming])

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-gray-500 text-sm">Start a conversation</p>
          <p className="text-gray-600 text-xs mt-1">Toggle Docs or Graph to include context</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-3">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {isStreaming && (
        <div className="flex justify-start mb-3">
          <div className="bg-gray-800 rounded-2xl rounded-bl-sm px-3 py-2">
            <Spinner size={3} />
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  )
}
