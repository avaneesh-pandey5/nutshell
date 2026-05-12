import { useCallback, useEffect, useState } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Panel,
} from '@xyflow/react'
import { useGraphStore } from '../../store/graphStore'
import { useGraph } from '../../hooks/useGraph'
import { replaceGraph, addEdge as addEdgeApi } from '../../api/graphApi'
import NodeEditSidebar from './NodeEditSidebar'
import Button from '../shared/Button'
import { v4 as uuidv4 } from 'uuid'

const NODE_TYPE_COLORS = {
  person: '#7c3aed',
  job: '#2563eb',
  education: '#16a34a',
  family: '#db2777',
  friend: '#d97706',
  personal_life: '#ea580c',
  place: '#0d9488',
  skill: '#0891b2',
  fact: '#4b5563',
}

function CustomNode({ data, selected }) {
  const color = NODE_TYPE_COLORS[data.node_type] || NODE_TYPE_COLORS.fact
  return (
    <div
      style={{ borderColor: color, backgroundColor: `${color}22` }}
      className={`border-2 rounded-lg px-3 py-2 min-w-24 text-center transition-shadow ${selected ? 'shadow-lg shadow-purple-500/30' : ''}`}
    >
      <div className="text-xs font-semibold text-gray-100">{data.label}</div>
      <div className="text-[10px] text-gray-400 mt-0.5">{data.node_type}</div>
    </div>
  )
}

const nodeTypes = { default: CustomNode }

export default function GraphPanel() {
  useGraph()
  const { nodes: storeNodes, edges: storeEdges, setGraph, setNodes: setStoreNodes, setEdges: setStoreEdges } = useGraphStore()
  const [nodes, setNodes, onNodesChange] = useNodesState(storeNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(storeEdges)
  const [selectedNodeId, setSelectedNodeId] = useState(null)

  // Sync store → flow when store updates
  useEffect(() => {
    if (storeNodes.length > 0) setNodes(storeNodes)
    if (storeEdges.length > 0) setEdges(storeEdges)
  }, [storeNodes, storeEdges])

  const onConnect = useCallback(
    async (params) => {
      const newEdge = { ...params, id: uuidv4(), animated: false }
      setEdges((eds) => addEdge(newEdge, eds))
      try {
        await addEdgeApi(newEdge)
      } catch { /* best-effort */ }
    },
    [setEdges]
  )

  const onNodeClick = useCallback((_, node) => setSelectedNodeId(node.id), [])

  const onPaneClick = useCallback(() => setSelectedNodeId(null), [])

  const saveLayout = async () => {
    try {
      const updated = await replaceGraph({ nodes, edges })
      setGraph(updated)
    } catch { /* best-effort */ }
  }

  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex-1">
        <ReactFlow
          nodes={storeNodes.length > 0 ? storeNodes : nodes}
          edges={storeEdges.length > 0 ? storeEdges : edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          colorMode="dark"
        >
          <Background color="#1e293b" gap={20} />
          <Controls className="!bg-gray-900 !border-gray-700 !rounded-lg" />
          <MiniMap nodeColor={(n) => NODE_TYPE_COLORS[n.data?.node_type] || '#4b5563'} className="!bg-gray-900 !border-gray-700" />
          <Panel position="top-right">
            <Button variant="ghost" size="xs" onClick={saveLayout}>Save layout</Button>
          </Panel>
        </ReactFlow>
      </div>
      {selectedNodeId && (
        <NodeEditSidebar nodeId={selectedNodeId} onClose={() => setSelectedNodeId(null)} />
      )}
    </div>
  )
}
