import { create } from 'zustand'

export const useChatStore = create((set) => ({
  messages: [],
  isStreaming: false,
  useRefactoredDocs: false,
  referGraph: false,
  pendingProposal: null,

  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),

  appendToken: (id, token) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, content: m.content + token } : m
      ),
    })),

  updateMessage: (id, updates) =>
    set((state) => ({
      messages: state.messages.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    })),

  // Mark an in-progress assistant message as a failed LLM error
  setMessageError: (id, errorText) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id ? { ...m, content: errorText, isError: true } : m
      ),
    })),

  setStreaming: (val) => set({ isStreaming: val }),
  toggleRefactoredDocs: () => set((s) => ({ useRefactoredDocs: !s.useRefactoredDocs })),
  toggleReferGraph: () => set((s) => ({ referGraph: !s.referGraph })),
  setPendingProposal: (p) => set({ pendingProposal: p }),
  clearProposal: () => set({ pendingProposal: null }),
}))
