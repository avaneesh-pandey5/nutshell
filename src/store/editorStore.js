import { create } from 'zustand'

export const useEditorStore = create((set) => ({
  openTabs: [],
  activeTabId: null,

  openTab: (tab) =>
    set((state) => {
      const exists = state.openTabs.find((t) => t.id === tab.id)
      if (exists) return { activeTabId: tab.id }
      return { openTabs: [...state.openTabs, tab], activeTabId: tab.id }
    }),

  closeTab: (tabId) =>
    set((state) => {
      const tabs = state.openTabs.filter((t) => t.id !== tabId)
      const active =
        state.activeTabId === tabId
          ? tabs[tabs.length - 1]?.id ?? null
          : state.activeTabId
      return { openTabs: tabs, activeTabId: active }
    }),

  setActiveTab: (tabId) => set({ activeTabId: tabId }),
}))
