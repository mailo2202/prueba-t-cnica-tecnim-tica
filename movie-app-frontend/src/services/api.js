import axios from 'axios'

// En Docker, usamos la ruta relativa /api que nginx redirige al backend
// En desarrollo local, usar 'http://localhost:5000/api'
const baseURL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests if available
const token = localStorage.getItem('token')
if (token) {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`
}

export default api

