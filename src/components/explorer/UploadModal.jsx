import { useRef, useState } from 'react'
import Modal from '../shared/Modal'
import Button from '../shared/Button'
import { uploadFile } from '../../api/filesApi'
import { useAppStore } from '../../store/appStore'

export default function UploadModal({ onClose }) {
  const [targetFolder, setTargetFolder] = useState('')
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef()
  const notify = useAppStore((s) => s.addNotification)

  const onFilePick = (e) => setFiles(Array.from(e.target.files))

  const submit = async () => {
    if (!files.length) return
    setLoading(true)
    try {
      await Promise.all(files.map((f) => uploadFile(f, targetFolder)))
      notify(`Uploaded ${files.length} file(s)`, 'success')
      onClose()
    } catch {
      notify('Upload failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal title="Upload Files" onClose={onClose}>
      <div className="space-y-3 mb-4">
        <div>
          <label className="text-xs text-gray-400 block mb-1">Target folder (leave empty for root)</label>
          <input
            type="text"
            placeholder="e.g. llm chats"
            value={targetFolder}
            onChange={(e) => setTargetFolder(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />
        </div>
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-gray-700 hover:border-purple-600 rounded-lg p-6 text-center cursor-pointer transition-colors"
        >
          {files.length > 0 ? (
            <p className="text-xs text-gray-300">{files.map((f) => f.name).join(', ')}</p>
          ) : (
            <p className="text-xs text-gray-500">Click to select files</p>
          )}
          <input ref={inputRef} type="file" multiple className="hidden" onChange={onFilePick} />
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={submit} disabled={loading || !files.length}>
          {loading ? 'Uploading…' : `Upload ${files.length > 0 ? files.length : ''}`}
        </Button>
      </div>
    </Modal>
  )
}
