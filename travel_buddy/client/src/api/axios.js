import axios from 'axios'
import toast from 'react-hot-toast'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('travel_buddy_token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => {
        return response
    },
    (error) => {
        const message = error.response?.data?.message || 'Something went wrong'

        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('travel_buddy_token')
            window.location.href = '/login'
            toast.error('Session expired. Please log in again.')
        } else if (error.response?.status >= 400) {
            toast.error(message)
        }

        return Promise.reject(error)
    }
)

export default api
