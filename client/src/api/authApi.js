import http from './http'

export const getCurrentUser = () => http.get('/auth/me')

export const loginRequest = (credentials) =>
  http.post('/auth/login', credentials)

export const registerRequest = (account) =>
  http.post('/auth/register', account)

export const logoutRequest = () => http.post('/auth/logout')
