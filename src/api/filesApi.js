import client from './client'

export const getFileTree = () => client.get('/files/tree').then((r) => r.data)

export const getFileContent = (path) =>
  client.get('/files/content', { params: { path } }).then((r) => r.data)

export const uploadFile = (file, targetFolder = '') => {
  const form = new FormData()
  form.append('file', file)
  form.append('target_folder', targetFolder)
  return client.post('/files/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then((r) => r.data)
}

export const createFolder = (path) =>
  client.post('/files/folder', { path }).then((r) => r.data)

export const deletePath = (path) =>
  client.delete('/files', { data: { path } }).then((r) => r.data)
