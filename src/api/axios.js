import axios from 'axios'
import router from '../router'
import { getToken, clearToken } from '../auth/token'
import { useAuthStore } from '../stores/auth'

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URI
})

// ⬇️ inject token ke setiap request
instance.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ⬇️ handle 401 global
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      clearToken()
      try {
        const auth = useAuthStore()
        auth.logout?.()  // kalau ada action logout
      } catch (e) {
        // kalau dipanggil di luar context (jarang), abaikan
      }
      router.push('/login')
    }

    return Promise.reject(error)
  }
)

export default instance