import client from './client'

export const getConfig = () => client.get('/config').then((r) => r.data)
export const setModel = (provider, model) =>
  client.patch('/config', { provider, model }).then((r) => r.data)
