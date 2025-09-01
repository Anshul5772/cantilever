import React, { createContext, useContext, useReducer, useEffect } from 'react'
import api from '../api/axios'
import toast from 'react-hot-toast'

export const AuthContext = createContext()

const authReducer = (state, action) => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, loading: action.payload }
        case 'SET_USER':
            return { ...state, user: action.payload, isAuthenticated: !!action.payload }
        case 'LOGOUT':
            return { ...state, user: null, isAuthenticated: false }
        default:
            return state
    }
}

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, {
        user: null,
        isAuthenticated: false,
        loading: true
    })

    // Check if user is logged in on app start
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const token = localStorage.getItem('travel_buddy_token')
                if (token) {
                    const { data } = await api.get('/auth/me')
                    dispatch({ type: 'SET_USER', payload: data.user })
                }
            } catch (error) {
                localStorage.removeItem('travel_buddy_token')
            } finally {
                dispatch({ type: 'SET_LOADING', payload: false })
            }
        }

        checkAuth()
    }, [])

    const login = async (credentials) => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true })
            const { data } = await api.post('/auth/login', credentials)

            localStorage.setItem('travel_buddy_token', data.token)
            dispatch({ type: 'SET_USER', payload: data.user })

            toast.success('Welcome back!')
            return { success: true }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' }
        } finally {
            dispatch({ type: 'SET_LOADING', payload: false })
        }
    }

    const register = async (userData) => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true })
            const { data } = await api.post('/auth/register', userData)

            localStorage.setItem('travel_buddy_token', data.token)
            dispatch({ type: 'SET_USER', payload: data.user })

            toast.success('Welcome to Travel Buddy!')
            return { success: true }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Registration failed' }
        } finally {
            dispatch({ type: 'SET_LOADING', payload: false })
        }
    }

    const logout = () => {
        localStorage.removeItem('travel_buddy_token')
        dispatch({ type: 'LOGOUT' })
        toast.success('Logged out successfully')
    }

    const updateProfile = async (profileData) => {
        try {
            const { data } = await api.put('/auth/profile', profileData)
            dispatch({ type: 'SET_USER', payload: data.user })
            toast.success('Profile updated successfully')
            return { success: true }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Update failed' }
        }
    }

    const value = {
        ...state,
        login,
        register,
        logout,
        updateProfile
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
