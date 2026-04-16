import axios from 'axios'
import Cookies from 'js-cookie'

// Create an Axios instance with the API base URL
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000, // Timeout after 10 seconds
})

// REQUEST INTERCEPTOR
// Before each request, we automatically add the JWT token
api.interceptors.request.use((config) => {
  // Retrieve the token stored in cookies
  const token = Cookies.get('token')
  
  // If the token exists, add it to the header
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  
  return config
})

// RESPONSE INTERCEPTOR
// If the server responds with an error, we handle it here
api.interceptors.response.use(
  (response) => response, // If everything is fine, return the response
  (error) => {
    const status = error.response?.status
    const code = error.response?.data?.code

    // If 401 (Unauthorized) or invalid token → redirect to login
    if (status === 401 || code === 4010 || code === 4011 || code === 4012) {
      Cookies.remove('token')
      // Check that we're not already on the login page
      if (globalThis.window !== undefined && globalThis.window.location.pathname !== '/login') {
        globalThis.window.location.href = '/login'
      }
    }

    return Promise.reject(error)
  }
)

export default api