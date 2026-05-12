import { create } from 'zustand'

export const useGraphStore = create((set) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  isDirty: false,

  setGraph: (data) => set({ nodes: data.nodes || [], edges: data.edges || [], isDirty: false }),
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  setSelectedNode: (id) => set({ selectedNodeId: id }),
  markClean: () => set({ isDirty: false }),
  markDirty: () => set({ isDirty: true }),
}))
