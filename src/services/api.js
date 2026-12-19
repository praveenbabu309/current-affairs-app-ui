import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(new Error('Unable to reach the server. Check your connection and try again.'))
    }
    const status = error.response.status
    const message = error.response.data?.message
    if (status >= 500) return Promise.reject(new Error(message || 'The server is temporarily unavailable.'))
    if (status === 404) return Promise.reject(new Error(message || 'The requested information was not found.'))
    return Promise.reject(new Error(message || 'The request could not be completed.'))
  },
)

export default api
