import client from './client'

export const getGitStatus = () => client.get('/git/status').then((r) => r.data)
export const commitAll = (message) =>
  client.post('/git/commit', { message }).then((r) => r.data)
