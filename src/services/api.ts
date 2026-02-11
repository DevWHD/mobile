import axios from 'axios'

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000'

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
})

export const productService = {
  getAll: async () => {
    const response = await api.get('/api/products')
    return response.data
  },
  getById: async (id: string) => {
    const response = await api.get(`/api/products/${id}`)
    return response.data
  },
}

export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/api/auth/login', { email, password })
    return response.data
  },
  register: async (data: any) => {
    const response = await api.post('/api/auth/register', data)
    return response.data
  },
}

export const cartService = {
  getCart: async () => {
    const response = await api.get('/api/cart')
    return response.data
  },
}

export const paymentService = {
  createPayment: async (payload: any) => {
    const response = await api.post('/api/payments/create', payload)
    return response.data
  },
}
