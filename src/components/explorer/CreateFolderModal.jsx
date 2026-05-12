import { useState } from 'react'
import Modal from '../shared/Modal'
import Button from '../shared/Button'
import { createFolder } from '../../api/filesApi'
import { useAppStore } from '../../store/appStore'

export default function CreateFolderModal({ onClose }) {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const notify = useAppStore((s) => s.addNotification)

  const submit = async () => {
    if (!name.trim()) return
    setLoading(true)
    try {
      await createFolder(name.trim())
      notify(`Created folder "${name}"`, 'success')
      onClose()
    } catch {
      notify('Failed to create folder', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal title="Create Folder" onClose={onClose}>
      <input
        autoFocus
        type="text"
        placeholder="folder-name or nested/path"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-purple-500 mb-4"
      />
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={submit} disabled={loading || !name.trim()}>
          {loading ? 'Creating…' : 'Create'}
        </Button>
      </div>
    </Modal>
  )
}
