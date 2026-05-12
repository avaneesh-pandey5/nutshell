import client from './client'

export const getTodos = () => client.get('/todos').then((r) => r.data)
export const markDone = (id) => client.patch(`/todos/${id}/done`).then((r) => r.data)
export const markPending = (id) => client.patch(`/todos/${id}/pending`).then((r) => r.data)
