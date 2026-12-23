import { CalendarDays, Pencil, Trash2 } from 'lucide-react'

const statuses = [
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'review', label: 'In review' },
  { value: 'done', label: 'Done' },
]

const priorities = ['low', 'medium', 'high']

function formatDeadline(deadline) {
  if (!deadline) return 'No deadline'
  const date = new Date(deadline)
  return Number.isNaN(date.getTime())
    ? 'Invalid deadline'
    : date.toLocaleDateString(undefined, {
        timeZone: 'UTC',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
}

function TaskCard({
  task,
  project,
  updating,
  onEdit,
  onDelete,
  onStatusChange,
  onPriorityChange,
}) {
  return (
    <article className="task-card">
      <div className="task-card-main">
        <div className="task-title-row">
          <span
            aria-hidden="true"
            className={`status-dot status-dot-${task.status}`}
          />
          <h3>{task.title}</h3>
          <div className="card-actions">
            <button
              aria-label={`Edit ${task.title}`}
              className="icon-button"
              disabled={updating}
              onClick={() => onEdit(task)}
              type="button"
            >
              <Pencil size={16} />
            </button>
            <button
              aria-label={`Delete ${task.title}`}
              className="icon-button icon-button-danger"
              disabled={updating}
              onClick={() => onDelete(task)}
              type="button"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        <div className="task-meta">
          <span className="task-project">
            <span
              aria-hidden="true"
              className="project-color-mark project-color-small"
              style={{ backgroundColor: project?.color || '#6366f1' }}
            />
            {project?.name || 'Unknown project'}
          </span>
          <span className="task-deadline">
            <CalendarDays size={14} />
            {formatDeadline(task.deadline)}
          </span>
        </div>
      </div>

      <div className="task-controls">
        <label className="task-control">
          <span>Status</span>
          <select
            aria-label={`Status for ${task.title}`}
            disabled={updating}
            onChange={(event) => onStatusChange(task, event.target.value)}
            value={task.status}
          >
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </label>
        <label className="task-control">
          <span>Priority</span>
          <select
            aria-label={`Priority for ${task.title}`}
            className={`priority-select priority-${task.priority}`}
            disabled={updating}
            onChange={(event) => onPriorityChange(task, event.target.value)}
            value={task.priority}
          >
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {priority[0].toUpperCase() + priority.slice(1)}
              </option>
            ))}
          </select>
        </label>
      </div>
    </article>
  )
}

export default TaskCard
