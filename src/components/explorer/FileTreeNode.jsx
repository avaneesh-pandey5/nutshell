import { useState } from 'react'
import StatusBadge from './StatusBadge'
import { useExplorerStore } from '../../store/explorerStore'
import { useEditorStore } from '../../store/editorStore'

const FolderIcon = ({ open }) => (
  <svg className="w-3.5 h-3.5 text-yellow-500 shrink-0" viewBox="0 0 16 16" fill="currentColor">
    {open
      ? <path d="M1 3.5A1.5 1.5 0 0 1 2.5 2h3.764c.34 0 .664.146.897.4l.79.9H13.5A1.5 1.5 0 0 1 15 4.8V12.5A1.5 1.5 0 0 1 13.5 14h-11A1.5 1.5 0 0 1 1 12.5V3.5z"/>
      : <path d="M9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.825a2 2 0 0 1-1.991-1.819l-.637-7A2 2 0 0 1 2 3H5.89l.720-1.243A1 1 0 0 1 7.5 1h1a1 1 0 0 1 .867.5L9.828 3z"/>}
  </svg>
)

const FileIcon = () => (
  <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" viewBox="0 0 16 16" fill="currentColor">
    <path d="M4 0h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H4z"/>
  </svg>
)

export default function FileTreeNode({ node, depth = 0 }) {
  const { expandedFolders, toggleFolder, selectFile, selectedFilePath } = useExplorerStore()
  const openTab = useEditorStore((s) => s.openTab)
  const isExpanded = expandedFolders.has(node.path)
  const isSelected = selectedFilePath === node.path
  const indent = depth * 12

  const handleClick = () => {
    if (node.is_dir) {
      toggleFolder(node.path)
    } else {
      selectFile(node.path)
      openTab({ id: node.path, type: 'file', path: node.path, label: node.name })
    }
  }

  return (
    <div>
      <div
        onClick={handleClick}
        className={`flex items-center gap-1.5 py-0.5 px-2 cursor-pointer text-xs rounded-sm select-none
          ${isSelected ? 'bg-gray-700 text-gray-100' : 'text-gray-300 hover:bg-gray-800'}`}
        style={{ paddingLeft: `${8 + indent}px` }}
      >
        {node.is_dir && (
          <svg className="w-3 h-3 text-gray-500 shrink-0" viewBox="0 0 16 16" fill="currentColor">
            <path d={isExpanded ? 'M2 5l6 6 6-6' : 'M5 2l6 6-6 6'} stroke="currentColor" strokeWidth="2" fill="none"/>
          </svg>
        )}
        {node.is_dir ? <FolderIcon open={isExpanded} /> : <FileIcon />}
        <span className="truncate flex-1">{node.name}</span>
        <StatusBadge status={node.git_status} />
      </div>
      {node.is_dir && isExpanded && node.children?.map((child) => (
        <FileTreeNode key={child.path} node={child} depth={depth + 1} />
      ))}
    </div>
  )
}
