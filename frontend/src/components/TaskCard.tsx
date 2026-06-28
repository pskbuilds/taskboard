import { useState } from 'react'
import type { Priority, Status, Task } from '../types'
import { COLUMNS } from '../types'
import { formatDistanceToNow, isPast, parseISO } from 'date-fns'

interface Props {
  task: Task
  onMove: (id: number, status: Status) => void
  onDelete: (id: number) => void
  onEdit: (task: Task) => void
}

const PRIORITY_CONFIG: Record<Priority, { label: string; dot: string }> = {
  LOW:    { label: 'Low',    dot: '#1baf7a' },
  MEDIUM: { label: 'Medium', dot: '#eda100' },
  HIGH:   { label: 'High',   dot: '#e34948' },
}

export function TaskCard({ task, onMove, onDelete, onEdit }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const priority = PRIORITY_CONFIG[task.priority]
  const otherColumns = COLUMNS.filter(c => c.id !== task.status)

  const dueDateLabel = (() => {
    if (!task.dueDate) return null
    const date = parseISO(task.dueDate)
    const overdue = isPast(date) && task.status !== 'DONE'
    return { text: formatDistanceToNow(date, { addSuffix: true }), overdue }
  })()

  return (
    <div className="task-card" onClick={() => onEdit(task)}>
      {/* Priority strip */}
      <div className="priority-strip" style={{ background: priority.dot }} />

      <div className="task-card-body">
        {/* Header row */}
        <div className="task-card-header">
          <span className="priority-badge" style={{ color: priority.dot }}>
            <span className="priority-dot" style={{ background: priority.dot }} />
            {priority.label}
          </span>
          <button
            className="menu-btn"
            onClick={e => { e.stopPropagation(); setMenuOpen(v => !v) }}
            aria-label="Task actions"
          >
            ···
          </button>
          {menuOpen && (
            <div className="dropdown" onClick={e => e.stopPropagation()}>
              <div className="dropdown-section-label">Move to</div>
              {otherColumns.map(col => (
                <button
                  key={col.id}
                  className="dropdown-item"
                  onClick={() => { onMove(task.id, col.id); setMenuOpen(false) }}
                >
                  {col.label}
                </button>
              ))}
              <div className="dropdown-divider" />
              <button className="dropdown-item" onClick={() => { onEdit(task); setMenuOpen(false) }}>
                Edit
              </button>
              <button
                className="dropdown-item danger"
                onClick={() => { onDelete(task.id); setMenuOpen(false) }}
              >
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Title */}
        <p className="task-title">{task.title}</p>

        {/* Description */}
        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}

        {/* Footer */}
        <div className="task-footer">
          {task.assignee && (
            <span className="assignee-chip">
              <span className="avatar">{task.assignee[0].toUpperCase()}</span>
              {task.assignee}
            </span>
          )}
          {dueDateLabel && (
            <span className="due-date" style={{ color: dueDateLabel.overdue ? '#e34948' : '#888780' }}>
              {dueDateLabel.overdue ? '⚠ ' : ''}
              {dueDateLabel.text}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
