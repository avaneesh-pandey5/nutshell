import { useState, useEffect } from 'react'
import Button from '../shared/Button'
import { updateNode, deleteNode } from '../../api/graphApi'
import { useGraphStore } from '../../store/graphStore'
import { getGraph } from '../../api/graphApi'

const NODE_TYPES = ['person', 'job', 'education', 'family', 'friend', 'personal_life', 'place', 'skill', 'fact']
const TYPE_COLORS = {
  person: 'bg-purple-900/40 border-purple-700',
  job: 'bg-blue-900/40 border-blue-700',
  education: 'bg-green-900/40 border-green-700',
  family: 'bg-pink-900/40 border-pink-700',
  friend: 'bg-yellow-900/40 border-yellow-700',
  personal_life: 'bg-orange-900/40 border-orange-700',
  place: 'bg-teal-900/40 border-teal-700',
  skill: 'bg-cyan-900/40 border-cyan-700',
  fact: 'bg-gray-800 border-gray-700',
}

export default function NodeEditSidebar({ nodeId, onClose }) {
  const { nodes, setGraph } = useGraphStore()
  const node = nodes.find((n) => n.id === nodeId)
  const [label, setLabel] = useState('')
  const [nodeType, setNodeType] = useState('fact')
  const [propsText, setPropsText] = useState('{}')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (node) {
      setLabel(node.data.label)
      setNodeType(node.data.node_type)
      setPropsText(JSON.stringify(node.data.properties || {}, null, 2))
    }
  }, [nodeId])

  if (!node) return null

  const save = async () => {
    setSaving(true)
    try {
      let props = {}
      try { props = JSON.parse(propsText) } catch { props = node.data.properties }
      const updated = await updateNode(nodeId, { data: { label, node_type: nodeType, properties: props } })
      setGraph(updated)
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    if (!confirm('Delete this node and its connections?')) return
    const updated = await deleteNode(nodeId)
    setGraph(updated)
    onClose()
  }

  return (
    <div className={`w-64 border-l border-gray-800 flex flex-col p-4 shrink-0 ${TYPE_COLORS[nodeType] || TYPE_COLORS.fact}`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-gray-300">Edit Node</span>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-300 cursor-pointer">×</button>
      </div>

      <div className="space-y-3 flex-1">
        <div>
          <label className="text-xs text-gray-400 block mb-1">Label</label>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-gray-100 focus:outline-none focus:border-purple-500"
          />
        </div>
        <div>
          <label className="text-xs text-gray-400 block mb-1">Type</label>
          <select
            value={nodeType}
            onChange={(e) => setNodeType(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-gray-100 focus:outline-none"
          >
            {NODE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-400 block mb-1">Properties (JSON)</label>
          <textarea
            value={propsText}
            onChange={(e) => setPropsText(e.target.value)}
            rows={6}
            className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-gray-100 font-mono focus:outline-none focus:border-purple-500 resize-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <Button variant="primary" size="sm" onClick={save} disabled={saving} className="justify-center">
          {saving ? 'Saving…' : 'Save'}
        </Button>
        <Button variant="danger" size="sm" onClick={remove} className="justify-center">Delete</Button>
      </div>
    </div>
  )
}
