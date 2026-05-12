import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getFileContent } from '../../api/filesApi'
import Spinner from '../shared/Spinner'

export default function MarkdownViewer({ path }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!path) return
    setLoading(true)
    setError('')
    getFileContent(path)
      .then((data) => setContent(data.content))
      .catch(() => setError('Failed to load file'))
      .finally(() => setLoading(false))
  }, [path])

  if (loading) return <div className="flex items-center justify-center flex-1 p-8"><Spinner size={6} /></div>
  if (error) return <div className="p-6 text-sm text-red-400">{error}</div>

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <article className="prose prose-invert prose-sm max-w-none prose-headings:text-gray-100 prose-p:text-gray-300 prose-code:text-purple-300 prose-pre:bg-gray-800 prose-blockquote:border-purple-500">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </article>
    </div>
  )
}
