import axios from 'axios'

// Le proxy Vite redirige /api vers le backend
export const http = axios.create({ baseURL: '/api' })
