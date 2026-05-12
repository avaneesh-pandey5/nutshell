import { useExplorerStore } from '../../store/explorerStore'
import FileTreeNode from './FileTreeNode'

export default function FileTree() {
  const fileTree = useExplorerStore((s) => s.fileTree)

  if (!fileTree) {
    return (
      <div className="p-4 text-xs text-gray-500">
        Connecting to backend...
      </div>
    )
  }

  const children = fileTree.children || []
  if (children.length === 0) {
    return (
      <div className="p-4 text-xs text-gray-500">
        No files yet. Upload or add files to the documents folder.
      </div>
    )
  }

  return (
    <div className="py-1">
      {children.map((node) => (
        <FileTreeNode key={node.path} node={node} depth={0} />
      ))}
    </div>
  )
}
