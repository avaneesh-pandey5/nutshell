import client from './client'

export const getGraph = () => client.get('/graph').then((r) => r.data)
export const replaceGraph = (data) => client.put('/graph', data).then((r) => r.data)
export const addNode = (node) => client.post('/graph/nodes', node).then((r) => r.data)
export const updateNode = (id, updates) =>
  client.put(`/graph/nodes/${id}`, updates).then((r) => r.data)
export const deleteNode = (id) => client.delete(`/graph/nodes/${id}`).then((r) => r.data)
export const addEdge = (edge) => client.post('/graph/edges', edge).then((r) => r.data)
export const deleteEdge = (id) => client.delete(`/graph/edges/${id}`).then((r) => r.data)
export const applyProposal = (proposal) =>
  client.post('/graph/apply-proposal', proposal).then((r) => r.data)
