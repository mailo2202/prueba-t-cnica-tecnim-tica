import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userEmail = localStorage.getItem('userEmail')
    
    if (token && userEmail) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      setIsAuthenticated(true)
      setUser({ email: userEmail })
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      const { token, email: userEmail } = response.data
      
      localStorage.setItem('token', token)
      localStorage.setItem('userEmail', userEmail)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      
      setIsAuthenticated(true)
      setUser({ email: userEmail })
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error al iniciar sesión'
      }
    }
  }

  const register = async (email, password) => {
    try {
      const response = await api.post('/auth/register', { email, password })
      const { token, email: userEmail } = response.data
      
      localStorage.setItem('token', token)
      localStorage.setItem('userEmail', userEmail)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      
      setIsAuthenticated(true)
      setUser({ email: userEmail })
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error al registrar usuario'
      }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    delete api.defaults.headers.common['Authorization']
    setIsAuthenticated(false)
    setUser(null)
  }

  const value = {
    isAuthenticated,
    user,
    login,
    register,
    logout,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

