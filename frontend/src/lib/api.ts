import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 30000,
})

import { supabase } from './supabase'

// Request interceptor: add auth token and log in dev
api.interceptors.request.use(async (config) => {
  if (import.meta.env.DEV) {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`)
  }
  
  const { data: { session } } = await supabase.auth.getSession()
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`
  }
  
  return config
})

// Response interceptor: extract data, handle errors uniformly
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.detail || error.message || 'An unexpected error occurred'
    console.error('[API Error]', message)
    return Promise.reject(new Error(message))
  }
)

// ------- Types -------
export interface Scan {
  id: string
  image_url: string
  disease_name: string
  status: 'healthy' | 'diseased'
  confidence: number
  severity: string
  description: string
  symptoms: string[]
  treatment: string[]
  prevention: string[]
  created_at: string
}

export interface PredictResponse extends Scan {}

// ------- API Functions -------
export const predictDisease = (file: File): Promise<PredictResponse> => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/api/predict', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }) as Promise<PredictResponse>
}

export const getHistory = (): Promise<Scan[]> => {
  return api.get('/api/history') as Promise<Scan[]>
}

export const clearHistory = (): Promise<void> => {
  return api.delete('/api/history') as Promise<void>
}

export default api
