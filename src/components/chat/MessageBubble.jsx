import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function ErrorBubble({ message }) {
  return (
    <div className="flex justify-start mb-3">
      <div className="max-w-[85%] rounded-2xl rounded-bl-sm px-3 py-2.5 bg-red-950 border border-red-800">
        <div className="flex items-start gap-2">
          <svg className="w-4 h-4 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          </svg>
          <div>
            <p className="text-xs font-semibold text-red-400 mb-0.5">LLM Error</p>
            <p className="text-sm text-red-200 leading-relaxed">{message}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MessageBubble({ message }) {
  if (message.isError) return <ErrorBubble message={message.content} />

  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm
          ${isUser
            ? 'bg-purple-700 text-white rounded-br-sm'
            : 'bg-gray-800 text-gray-200 rounded-bl-sm'
          }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        ) : (
          <div className="prose prose-invert prose-xs max-w-none prose-p:my-1 prose-headings:text-gray-100 prose-code:text-purple-300 prose-pre:bg-gray-900 prose-pre:text-xs">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content || '…'}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  )
}
