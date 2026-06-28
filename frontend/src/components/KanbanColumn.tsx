import type { Column, Status, Task } from '../types'
import { TaskCard } from './TaskCard'

interface Props {
  column: Column
  tasks: Task[]
  onAddTask: (status: Status) => void
  onMove: (id: number, status: Status) => void
  onDelete: (id: number) => void
  onEdit: (task: Task) => void
}

export function KanbanColumn({ column, tasks, onAddTask, onMove, onDelete, onEdit }: Props) {
  return (
    <div className="kanban-column">
      {/* Column header */}
      <div className="column-header">
        <div className="column-title-row">
          <span className="column-dot" style={{ background: column.accent }} />
          <h3 className="column-title">{column.label}</h3>
          <span className="column-count">{tasks.length}</span>
        </div>
        <button
          className="add-task-btn"
          onClick={() => onAddTask(column.id)}
          aria-label={`Add task to ${column.label}`}
          title="Add task"
        >
          +
        </button>
      </div>

      {/* Task list */}
      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-column" onClick={() => onAddTask(column.id)}>
            <span className="empty-icon">+</span>
            <span>Add a task</span>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onMove={onMove}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </div>
    </div>
  )
}
