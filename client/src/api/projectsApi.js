import http from './http'

export const getProjects = () => http.get('/projects')

export const getProject = (projectId) => http.get(`/projects/${projectId}`)

export const createProject = (project) => http.post('/projects', project)

export const updateProject = (projectId, updates) =>
  http.patch(`/projects/${projectId}`, updates)

export const deleteProject = (projectId) =>
  http.delete(`/projects/${projectId}`)
