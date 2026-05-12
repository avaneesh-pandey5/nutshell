import { useTodoStore } from '../../store/todoStore'
import { useTodos, useTodoRefresh } from '../../hooks/useTodoRefresh'
import { markDone, markPending } from '../../api/todosApi'
import Spinner from '../shared/Spinner'

const PRIORITY_DOT = {
  high: 'bg-red-500',
  medium: 'bg-yellow-500',
  low: 'bg-gray-500',
}

const CATEGORY_COLORS = {
  career:        'text-blue-400 bg-blue-900/30',
  learning:      'text-purple-400 bg-purple-900/30',
  personal:      'text-orange-400 bg-orange-900/30',
  health:        'text-green-400 bg-green-900/30',
  relationships: 'text-pink-400 bg-pink-900/30',
  finance:       'text-yellow-400 bg-yellow-900/30',
  other:         'text-gray-400 bg-gray-800',
}

const CATEGORY_ORDER = ['career', 'learning', 'personal', 'health', 'relationships', 'finance', 'other']
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

function TodoItem({ todo }) {
  const toggleTodo = useTodoStore((s) => s.toggleTodo)
  const isDone = todo.status === 'done'

  const toggle = async () => {
    const next = isDone ? 'pending' : 'done'
    toggleTodo(todo.id, next)
    try {
      isDone ? await markPending(todo.id) : await markDone(todo.id)
    } catch {
      toggleTodo(todo.id, todo.status) // revert on failure
    }
  }

  return (
    <div className={`flex items-start gap-2.5 py-1.5 px-2 rounded-md group transition-colors ${isDone ? 'opacity-40' : 'hover:bg-gray-800/60'}`}>
      {/* Checkbox */}
      <button
        onClick={toggle}
        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer transition-colors
          ${isDone ? 'bg-purple-600 border-purple-600' : 'border-gray-600 hover:border-purple-500'}`}
      >
        {isDone && (
          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/>
          </svg>
        )}
      </button>

      {/* Priority dot */}
      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${PRIORITY_DOT[todo.priority] ?? 'bg-gray-500'}`} />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-xs leading-relaxed ${isDone ? 'line-through text-gray-500' : 'text-gray-200'}`}>
          {todo.title}
        </p>
        {todo.notes && !isDone && (
          <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">{todo.notes}</p>
        )}
      </div>
    </div>
  )
}

function CategoryGroup({ category, todos }) {
  const pending = todos.filter((t) => t.status === 'pending')
  const done = todos.filter((t) => t.status === 'done')
  const colorCls = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.other

  return (
    <div className="mb-3">
      <div className="flex items-center gap-2 mb-1 px-2">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${colorCls}`}>
          {category}
        </span>
        <span className="text-[10px] text-gray-600">
          {pending.length} pending{done.length > 0 ? `, ${done.length} done` : ''}
        </span>
      </div>
      {[...pending, ...done]
        .sort((a, b) => (PRIORITY_ORDER[a.priority] ?? 1) - (PRIORITY_ORDER[b.priority] ?? 1))
        .map((t) => <TodoItem key={t.id} todo={t} />)}
    </div>
  )
}

export default function TodoList() {
  useTodos()

  const { todos, lastRefreshed, refreshing, refreshMessage } = useTodoStore()
  const { refresh } = useTodoRefresh()

  // Group by category, maintaining order
  const groups = CATEGORY_ORDER.reduce((acc, cat) => {
    const items = todos.filter((t) => t.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})
  // Catch any categories not in CATEGORY_ORDER
  todos.forEach((t) => {
    if (!groups[t.category]) groups[t.category] = todos.filter((x) => x.category === t.category)
  })

  const pendingCount = todos.filter((t) => t.status === 'pending').length
  const formatted = lastRefreshed
    ? new Date(lastRefreshed).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : null

  return (
    <div className="flex flex-col border-t border-gray-800 min-h-0" style={{ height: '50%' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 shrink-0 border-b border-gray-800/60">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-300">To-Do</span>
          {pendingCount > 0 && (
            <span className="text-[10px] bg-purple-800 text-purple-200 px-1.5 py-0.5 rounded-full font-medium">
              {pendingCount}
            </span>
          )}
          {formatted && (
            <span className="text-[10px] text-gray-600">· {formatted}</span>
          )}
        </div>
        <button
          onClick={refresh}
          disabled={refreshing}
          className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-md bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-400 hover:text-gray-200 disabled:opacity-50 cursor-pointer transition-colors"
        >
          {refreshing
            ? <><Spinner size={3} /> Refreshing…</>
            : <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                Refresh
              </>
          }
        </button>
      </div>

      {/* Status line */}
      {refreshing && refreshMessage && (
        <div className="px-4 py-1.5 text-[10px] text-gray-500 border-b border-gray-800/40 shrink-0">
          {refreshMessage}
        </div>
      )}

      {/* List */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
        {todos.length === 0 && !refreshing && (
          <div className="text-center py-6">
            <p className="text-xs text-gray-600">No tasks yet.</p>
            <p className="text-[10px] text-gray-700 mt-1">Hit Refresh to generate from your refactored docs.</p>
          </div>
        )}
        {Object.entries(groups).map(([cat, items]) => (
          <CategoryGroup key={cat} category={cat} todos={items} />
        ))}
      </div>
    </div>
  )
}
