import { useEditorStore } from '../../store/editorStore'

const TAB_ICONS = {
  file: (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16">
      <path d="M4 0h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2z"/>
    </svg>
  ),
  graph: (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
    </svg>
  ),
  refactor: (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
    </svg>
  ),
}

export default function TabBar() {
  const { openTabs, activeTabId, setActiveTab, closeTab } = useEditorStore()

  if (!openTabs.length) return null

  return (
    <div className="flex items-center border-b border-gray-800 bg-gray-950 overflow-x-auto shrink-0">
      {openTabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs cursor-pointer border-r border-gray-800 shrink-0 group
            ${activeTabId === tab.id ? 'bg-gray-900 text-gray-100 border-b-2 border-b-purple-500' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900'}`}
        >
          <span className="opacity-60">{TAB_ICONS[tab.type] || TAB_ICONS.file}</span>
          <span className="max-w-32 truncate">{tab.label}</span>
          <button
            onClick={(e) => { e.stopPropagation(); closeTab(tab.id) }}
            className="ml-1 opacity-0 group-hover:opacity-100 hover:text-white transition-opacity cursor-pointer"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
