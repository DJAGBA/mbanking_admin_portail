import axios from 'axios'
import { getToken, removeToken, isTokenExpired } from './tokenUtils'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
})

const redirectToLogin = () => {
  if (globalThis.window?.location.pathname !== '/login') {
    globalThis.window.location.href = '/login'
  }
}

// Add JWT token to requests
api.interceptors.request.use((config) => {
  const token = getToken()
  
  if (token) {
    if (isTokenExpired(token)) {
      removeToken()
      redirectToLogin()
      return Promise.reject(new Error('Token expired'))
    }
    config.headers.Authorization = `Bearer ${token}`
  }
  
  return config
})

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const code = error.response?.data?.code

    if (status === 401 || code === 4000 || code === 4010 || code === 4011 || code === 4012 || code === 4040 || code === 4090 || code === 4220 || code === 5000) {
      removeToken()
      redirectToLogin()
      return Promise.reject(error)
    }

    return Promise.reject(error)
  }
)

export default api