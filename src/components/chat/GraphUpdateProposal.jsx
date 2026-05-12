import { useChatStore } from '../../store/chatStore'
import { useGraphStore } from '../../store/graphStore'
import { applyProposal } from '../../api/graphApi'
import { getGraph } from '../../api/graphApi'

export default function GraphUpdateProposal() {
  const { pendingProposal, clearProposal } = useChatStore()
  const setGraph = useGraphStore((s) => s.setGraph)

  if (!pendingProposal) return null

  const nodeCount = pendingProposal.proposed_nodes?.length || 0
  const edgeCount = pendingProposal.proposed_edges?.length || 0

  const confirm = async () => {
    try {
      await applyProposal(pendingProposal)
      const updated = await getGraph()
      setGraph(updated)
    } catch { /* best-effort */ }
    clearProposal()
  }

  return (
    <div className="mx-3 mb-2 p-3 bg-purple-900/30 border border-purple-700 rounded-lg">
      <p className="text-xs font-semibold text-purple-300 mb-1">
        Knowledge graph update
      </p>
      <p className="text-xs text-gray-400 mb-0.5">{pendingProposal.reason}</p>
      <p className="text-xs text-gray-500 mb-3">
        {nodeCount} node{nodeCount !== 1 ? 's' : ''}, {edgeCount} connection{edgeCount !== 1 ? 's' : ''}
      </p>
      <div className="flex gap-2">
        <button
          onClick={confirm}
          className="px-3 py-1 text-xs bg-purple-600 hover:bg-purple-500 text-white rounded transition-colors cursor-pointer"
        >
          Add to graph
        </button>
        <button
          onClick={clearProposal}
          className="px-3 py-1 text-xs text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
        >
          Ignore
        </button>
      </div>
    </div>
  )
}
