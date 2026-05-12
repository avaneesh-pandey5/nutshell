import { create } from 'zustand'

export const useExplorerStore = create((set) => ({
  fileTree: null,
  gitStatusMap: {},
  selectedFilePath: null,
  expandedFolders: new Set(),

  setFileTree: (tree) => set({ fileTree: tree }),
  setGitStatus: (map) => set({ gitStatusMap: map }),
  selectFile: (path) => set({ selectedFilePath: path }),
  toggleFolder: (path) =>
    set((state) => {
      const next = new Set(state.expandedFolders)
      next.has(path) ? next.delete(path) : next.add(path)
      return { expandedFolders: next }
    }),
  expandFolder: (path) =>
    set((state) => {
      const next = new Set(state.expandedFolders)
      next.add(path)
      return { expandedFolders: next }
    }),
}))
