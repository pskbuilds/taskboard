import { useCallback, useEffect, useReducer } from 'react'
import { taskApi } from '../api/taskApi'
import type { CreateTaskPayload, Status, Task, UpdateTaskPayload } from '../types'

interface State {
  tasks: Task[]
  loading: boolean
  error: string | null
}

type Action =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Task[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: number }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'FETCH_START':   return { ...state, loading: true, error: null }
    case 'FETCH_SUCCESS': return { tasks: action.payload, loading: false, error: null }
    case 'FETCH_ERROR':   return { ...state, loading: false, error: action.payload }
    case 'ADD_TASK':      return { ...state, tasks: [action.payload, ...state.tasks] }
    case 'UPDATE_TASK':   return { ...state, tasks: state.tasks.map(t => t.id === action.payload.id ? action.payload : t) }
    case 'DELETE_TASK':   return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) }
  }
}

export function useTasks() {
  const [state, dispatch] = useReducer(reducer, { tasks: [], loading: true, error: null })

  const fetchTasks = useCallback(async () => {
    dispatch({ type: 'FETCH_START' })
    try {
      const tasks = await taskApi.getAll()
      dispatch({ type: 'FETCH_SUCCESS', payload: tasks })
    } catch {
      dispatch({ type: 'FETCH_ERROR', payload: 'Failed to load tasks. Is the server running?' })
    }
  }, [])

  useEffect(() => { fetchTasks() }, [fetchTasks])

  const createTask = async (payload: CreateTaskPayload) => {
    const task = await taskApi.create(payload)
    dispatch({ type: 'ADD_TASK', payload: task })
    return task
  }

  const updateTask = async (id: number, payload: UpdateTaskPayload) => {
    const task = await taskApi.update(id, payload)
    dispatch({ type: 'UPDATE_TASK', payload: task })
    return task
  }

  const moveTask = async (id: number, status: Status) => {
    const task = await taskApi.updateStatus(id, status)
    dispatch({ type: 'UPDATE_TASK', payload: task })
  }

  const deleteTask = async (id: number) => {
    await taskApi.delete(id)
    dispatch({ type: 'DELETE_TASK', payload: id })
  }

  return { ...state, fetchTasks, createTask, updateTask, moveTask, deleteTask }
}
