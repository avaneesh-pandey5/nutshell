import { useEditorStore } from '../../store/editorStore'
import ContextToggles from './ContextToggles'
import ChatMessages from './ChatMessages'
import ChatInput from './ChatInput'
import GraphUpdateProposal from './GraphUpdateProposal'
import Button from '../shared/Button'

export default function ChatPanel() {
  const openTab = useEditorStore((s) => s.openTab)

  const openGraph = () =>
    openTab({ id: '__graph__', type: 'graph', label: 'Knowledge Graph' })

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-3 pt-3 pb-2 border-b border-gray-800 flex items-center justify-between shrink-0">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Chat</span>
        <Button variant="ghost" size="xs" onClick={openGraph} title="Open knowledge graph">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
          </svg>
          Graph
        </Button>
      </div>

      <ContextToggles />
      <ChatMessages />
      <GraphUpdateProposal />
      <ChatInput />
    </div>
  )
}
