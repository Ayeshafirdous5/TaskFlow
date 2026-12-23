import http from './http'

export const getTasks = (projectId) =>
  http.get('/tasks', {
    params: projectId ? { projectId } : undefined,
  })

export const getTask = (taskId) => http.get(`/tasks/${taskId}`)

export const createTask = (task) => http.post('/tasks', task)

export const updateTask = (taskId, updates) =>
  http.patch(`/tasks/${taskId}`, updates)

export const deleteTask = (taskId) => http.delete(`/tasks/${taskId}`)
