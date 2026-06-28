import { useState } from 'react'
import type { Status, Task } from './types'
import { COLUMNS } from './types'
import { KanbanColumn } from './components/KanbanColumn'
import { TaskModal } from './components/TaskModal'
import { useTasks } from './hooks/useTasks'
import './styles.css'

type ModalState =
  | { mode: 'closed' }
  | { mode: 'create'; status: Status }
  | { mode: 'edit'; task: Task }

export default function App() {
  const { tasks, loading, error, createTask, updateTask, moveTask, deleteTask } = useTasks()
  const [modal, setModal] = useState<ModalState>({ mode: 'closed' })
  const [search, setSearch] = useState('')

  const openCreate = (status: Status) => setModal({ mode: 'create', status })
  const openEdit   = (task: Task)    => setModal({ mode: 'edit', task })
  const closeModal = ()              => setModal({ mode: 'closed' })

  const filtered = search.trim()
    ? tasks.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description?.toLowerCase().includes(search.toLowerCase()) ||
        t.assignee?.toLowerCase().includes(search.toLowerCase())
      )
    : tasks

  const tasksFor = (status: Status) => filtered.filter(t => t.status === status)

  const handleSave = async (payload: Parameters<typeof createTask>[0] | Parameters<typeof updateTask>[1]) => {
    if (modal.mode === 'create') {
      await createTask({ ...payload, status: modal.status })
    } else if (modal.mode === 'edit') {
      await updateTask(modal.task.id, payload)
    }
  }

  const totalByStatus = COLUMNS.map(c => ({ ...c, count: tasks.filter(t => t.status === c.id).length }))

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">⬡</span>
            <span className="logo-text">TaskBoard</span>
          </div>
          <div className="header-stats">
            {totalByStatus.map(col => (
              <span key={col.id} className="stat-chip">
                <span className="stat-dot" style={{ background: col.accent }} />
                {col.count} {col.label.toLowerCase()}
              </span>
            ))}
          </div>
        </div>

        <div className="header-right">
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              placeholder="Search tasks…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')} aria-label="Clear search">✕</button>
            )}
          </div>
          <button className="btn btn-primary" onClick={() => openCreate('TODO')}>
            + New task
          </button>
        </div>
      </header>

      {/* Main board */}
      <main className="board-wrapper">
        {loading && (
          <div className="board-state">
            <div className="spinner" />
            <p>Loading tasks…</p>
          </div>
        )}

        {error && (
          <div className="board-state error">
            <p className="error-icon">⚠</p>
            <p>{error}</p>
            <p className="error-hint">Make sure the Spring Boot server is running on port 8080.</p>
          </div>
        )}

        {!loading && !error && (
          <div className="kanban-board">
            {COLUMNS.map(col => (
              <KanbanColumn
                key={col.id}
                column={col}
                tasks={tasksFor(col.id)}
                onAddTask={openCreate}
                onMove={moveTask}
                onDelete={deleteTask}
                onEdit={openEdit}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {modal.mode !== 'closed' && (
        <TaskModal
          task={modal.mode === 'edit' ? modal.task : null}
          defaultStatus={modal.mode === 'create' ? modal.status : 'TODO'}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
