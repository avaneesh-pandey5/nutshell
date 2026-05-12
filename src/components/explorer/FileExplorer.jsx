import { useState } from 'react'
import FileTree from './FileTree'
import CreateFolderModal from './CreateFolderModal'
import UploadModal from './UploadModal'
import Button from '../shared/Button'
import Spinner from '../shared/Spinner'
import { useFileTree } from '../../hooks/useFileTree'
import { useRefactorStream } from '../../hooks/useRefactorStream'
import { useAppStore } from '../../store/appStore'
import { useEditorStore } from '../../store/editorStore'

export default function FileExplorer() {
  useFileTree()

  const [showCreate, setShowCreate] = useState(false)
  const [showUpload, setShowUpload] = useState(false)
  const refactorRunning = useAppStore((s) => s.refactorRunning)
  const { run } = useRefactorStream()
  const openTab = useEditorStore((s) => s.openTab)

  const openRefactorTab = () => {
    openTab({ id: '__refactor__', type: 'refactor', label: 'Refactor' })
  }

  const handleRefactor = () => {
    openRefactorTab()
    run()
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-3 pt-3 pb-2 border-b border-gray-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Documents</span>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="xs" onClick={() => setShowCreate(true)} title="New folder">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
              </svg>
            </Button>
            <Button variant="ghost" size="xs" onClick={() => setShowUpload(true)} title="Upload">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
              </svg>
            </Button>
          </div>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={handleRefactor}
          disabled={refactorRunning}
          className="w-full justify-center"
        >
          {refactorRunning ? (
            <><Spinner size={3} /> Refactoring…</>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
              Refactor
            </>
          )}
        </Button>
      </div>

      {/* File Tree */}
      <div className="flex-1 overflow-y-auto">
        <FileTree />
      </div>

      {showCreate && <CreateFolderModal onClose={() => setShowCreate(false)} />}
      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
    </div>
  )
}
