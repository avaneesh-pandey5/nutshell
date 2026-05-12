import { create } from 'zustand'

export const useTodoStore = create((set) => ({
  todos: [],
  lastRefreshed: null,
  refreshing: false,
  refreshMessage: '',

  setTodos: (todos, lastRefreshed) => set({ todos, lastRefreshed }),
  setRefreshing: (v) => set({ refreshing: v }),
  setRefreshMessage: (msg) => set({ refreshMessage: msg }),

  toggleTodo: (id, newStatus) =>
    set((s) => ({
      todos: s.todos.map((t) => (t.id === id ? { ...t, status: newStatus } : t)),
    })),
}))
