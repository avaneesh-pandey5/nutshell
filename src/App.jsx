import PanelShell from './components/layout/PanelShell'
import FileExplorer from './components/explorer/FileExplorer'
import MainPanel from './components/editor/MainPanel'
import ChatPanel from './components/chat/ChatPanel'
import ToastContainer from './components/shared/Toast'
import ModelSelector from './components/layout/ModelSelector'
import { useEditorStore } from './store/editorStore'

export default function App() {
  const openTab = useEditorStore((s) => s.openTab)

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-950 text-gray-100 overflow-hidden">
      {/* Top bar */}
      <header className="h-9 border-b border-gray-800 flex items-center px-4 gap-3 shrink-0 bg-gray-950">
        <span className="text-sm font-bold text-purple-400 tracking-tight">nutshell</span>
        <span className="text-xs text-gray-600">personal knowledge</span>
        <div className="flex-1" />
        <button
          onClick={() => openTab({ id: '__graph__', type: 'graph', label: 'Knowledge Graph' })}
          className="text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer px-2 py-1 rounded hover:bg-gray-800"
        >
          Graph
        </button>
        <button
          onClick={() => openTab({ id: '__refactor__', type: 'refactor', label: 'Refactor' })}
          className="text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer px-2 py-1 rounded hover:bg-gray-800"
        >
          Refactor
        </button>
        <div className="w-px h-4 bg-gray-800 mx-1" />
        <ModelSelector />
      </header>

      <PanelShell
        left={<FileExplorer />}
        center={<MainPanel />}
        right={<ChatPanel />}
      />

      <ToastContainer />
    </div>
  )
}
