import axios from 'axios'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export function getApiErrorMessage(error) {
  if (error.response?.data?.message) {
    return error.response.data.message
  }

  if (error.request) {
    return "We couldn't reach TaskFlow. Check your connection and try again."
  }

  return 'Something went wrong. Please try again.'
}

export default http
