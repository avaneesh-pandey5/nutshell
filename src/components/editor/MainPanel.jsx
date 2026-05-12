import { useEditorStore } from '../../store/editorStore'
import TabBar from './TabBar'
import MarkdownViewer from './MarkdownViewer'
import GraphPanel from './GraphPanel'
import RefactorProgressPanel from './RefactorProgressPanel'

export default function MainPanel() {
  const { openTabs, activeTabId } = useEditorStore()
  const activeTab = openTabs.find((t) => t.id === activeTabId)

  if (!activeTab) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600 text-sm">Select a file to view</p>
            <p className="text-gray-700 text-xs mt-1">or open the Graph / Refactor panel</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <TabBar />
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        {activeTab.type === 'file' && <MarkdownViewer path={activeTab.path} />}
        {activeTab.type === 'graph' && <GraphPanel />}
        {activeTab.type === 'refactor' && <RefactorProgressPanel />}
      </div>
    </div>
  )
}
