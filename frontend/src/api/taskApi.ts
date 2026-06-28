import axios from 'axios'
import type { ApiResponse, CreateTaskPayload, Task, UpdateTaskPayload, Status } from '../types'

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

export const taskApi = {
  getAll: async (): Promise<Task[]> => {
    const res = await api.get<ApiResponse<Task[]>>('/tasks')
    return res.data.data
  },

  getById: async (id: number): Promise<Task> => {
    const res = await api.get<ApiResponse<Task>>(`/tasks/${id}`)
    return res.data.data
  },

  create: async (payload: CreateTaskPayload): Promise<Task> => {
    const res = await api.post<ApiResponse<Task>>('/tasks', payload)
    return res.data.data
  },

  update: async (id: number, payload: UpdateTaskPayload): Promise<Task> => {
    const res = await api.put<ApiResponse<Task>>(`/tasks/${id}`, payload)
    return res.data.data
  },

  updateStatus: async (id: number, status: Status): Promise<Task> => {
    const res = await api.patch<ApiResponse<Task>>(`/tasks/${id}/status`, null, {
      params: { status },
    })
    return res.data.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/tasks/${id}`)
  },
}
