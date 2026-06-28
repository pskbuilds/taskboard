export type Status   = 'TODO' | 'IN_PROGRESS' | 'DONE'
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface Task {
  id: number
  title: string
  description?: string
  status: Status
  priority: Priority
  dueDate?: string
  assignee?: string
  createdAt: string
  updatedAt: string
}

export interface CreateTaskPayload {
  title: string
  description?: string
  status?: Status
  priority?: Priority
  dueDate?: string
  assignee?: string
}

export interface UpdateTaskPayload {
  title?: string
  description?: string
  status?: Status
  priority?: Priority
  dueDate?: string
  assignee?: string
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export interface Column {
  id: Status
  label: string
  color: string
  accent: string
}

export const COLUMNS: Column[] = [
  { id: 'TODO',        label: 'To do',       color: '#f1f0eb', accent: '#888780' },
  { id: 'IN_PROGRESS', label: 'In progress',  color: '#eef3fc', accent: '#2a78d6' },
  { id: 'DONE',        label: 'Done',         color: '#edf6ee', accent: '#1baf7a' },
]
