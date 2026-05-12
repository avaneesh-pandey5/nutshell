import { useAppStore } from '../../store/appStore'
import TodoList from './TodoList'

const TYPE_STYLES = {
  file_start: 'text-gray-400',
  file_done: 'text-green-400',
  merge_start: 'text-blue-400',
  merge_done: 'text-blue-300',
  graph_update: 'text-purple-400',
  commit_done: 'text-green-300 font-semibold',
  error: 'text-red-400',
  info: 'text-yellow-400',
}

const TYPE_ICON = {
  file_start: '⏳',
  file_done: '✓',
  merge_start: '⚙',
  merge_done: '✓',
  graph_update: '◆',
  commit_done: '●',
  error: '✕',
  info: 'ℹ',
}

export default function RefactorProgressPanel() {
  const { refactorRunning, refactorEvents } = useAppStore()

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* ── Top half: progress log ── */}
      <div className="flex flex-col overflow-hidden" style={{ height: '50%' }}>
        <div className="px-4 pt-4 pb-2 shrink-0 border-b border-gray-800/60">
          <h2 className="text-xs font-semibold text-gray-300">Refactor Progress</h2>
          <p className="text-[10px] text-gray-600 mt-0.5">
            Summarizes changed documents and updates the knowledge graph.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3">
          {refactorRunning && refactorEvents.length === 0 && (
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-3 h-3 border border-gray-600 border-t-purple-400 rounded-full animate-spin" />
              Starting refactor pipeline…
            </div>
          )}

          {refactorEvents.length === 0 && !refactorRunning && (
            <p className="text-xs text-gray-600">No events yet. Press Refactor to begin.</p>
          )}

          <div className="space-y-1 font-mono">
            {refactorEvents.map((evt, i) =>
              evt.type === 'error' ? (
                <div key={i} className="flex items-start gap-2 p-2 rounded bg-red-950 border border-red-800 mt-1">
                  <svg className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span className="text-xs text-red-300 leading-relaxed">{evt.message}</span>
                </div>
              ) : (
                <div key={i} className={`text-xs flex gap-2 ${TYPE_STYLES[evt.type] || 'text-gray-300'}`}>
                  <span className="shrink-0 w-4 text-center">{TYPE_ICON[evt.type] || '·'}</span>
                  <span>{evt.message}</span>
                </div>
              )
            )}
          </div>

          {refactorRunning && refactorEvents.length > 0 && !refactorEvents.some((e) => e.type === 'error') && (
            <div className="flex items-center gap-2 text-xs text-gray-400 mt-3">
              <div className="w-3 h-3 border border-gray-600 border-t-purple-400 rounded-full animate-spin" />
              Processing…
            </div>
          )}

          {!refactorRunning && refactorEvents.some((e) => e.type === 'commit_done') && (
            <div className="mt-3 p-2.5 bg-green-900/20 border border-green-800 rounded text-xs text-green-300">
              Refactor complete. Documents committed and graph updated.
            </div>
          )}
        </div>
      </div>

      {/* ── Bottom half: to-do list ── */}
      <TodoList />
    </div>
  )
}
