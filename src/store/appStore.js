import { create } from 'zustand'

export const useAppStore = create((set) => ({
  // Active model config
  activeProvider: 'claude',
  activeModel: 'claude-opus-4-5',
  availableModels: [],       // [{provider, model, label}]

  // Refactor state
  refactorRunning: false,
  refactorEvents: [],

  // Toasts
  notifications: [],

  setActiveConfig: (provider, model) => set({ activeProvider: provider, activeModel: model }),
  setAvailableModels: (models) => set({ availableModels: models }),

  setRefactorRunning: (v) => set({ refactorRunning: v }),
  addRefactorEvent: (evt) =>
    set((s) => ({ refactorEvents: [...s.refactorEvents, evt] })),
  clearRefactorEvents: () => set({ refactorEvents: [] }),

  addNotification: (msg, type = 'info') =>
    set((s) => ({
      notifications: [...s.notifications, { id: Date.now(), msg, type }],
    })),
  dismissNotification: (id) =>
    set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),
}))
