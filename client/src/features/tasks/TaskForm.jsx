import { useState } from 'react'
import { X } from 'lucide-react'
import { getApiErrorMessage } from '../../api/http'

const taskStatuses = [
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'review', label: 'In review' },
  { value: 'done', label: 'Done' },
]

const taskPriorities = ['low', 'medium', 'high']

function getDateInputValue(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

function TaskForm({ task, projects, onCancel, onSubmit }) {
  const initialProjectId = typeof task?.project === 'string'
    ? task.project
    : task?.project?._id
  const [form, setForm] = useState({
    title: task?.title || '',
    projectId: initialProjectId || projects[0]?._id || '',
    description: task?.description || '',
    priority: task?.priority || 'medium',
    status: task?.status || 'todo',
    deadline: getDateInputValue(task?.deadline),
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitting) return

    setSubmitting(true)
    setError('')
    const taskData = {
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      deadline: form.deadline || null,
    }

    if (task) {
      taskData.status = form.status
    } else {
      taskData.projectId = form.projectId
    }

    try {
      await onSubmit(taskData)
      onCancel()
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="dialog-backdrop">
      <section
        aria-labelledby="task-form-title"
        aria-modal="true"
        className="form-dialog"
        role="dialog"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">{task ? 'TASK DETAILS' : 'NEW TASK'}</p>
            <h2 id="task-form-title">{task ? 'Edit task' : 'Create a task'}</h2>
          </div>
          <button
            aria-label="Close task form"
            className="icon-button"
            disabled={submitting}
            onClick={onCancel}
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <form className="crud-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Task title</span>
            <input
              autoFocus
              maxLength={150}
              minLength={2}
              name="title"
              onChange={handleChange}
              required
              value={form.title}
            />
          </label>

          {!task ? (
            <label className="form-field">
              <span>Project</span>
              <select
                name="projectId"
                onChange={handleChange}
                required
                value={form.projectId}
              >
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div className="form-field">
              <span>Project</span>
              <p className="readonly-project">
                {typeof task.project === 'object'
                  ? task.project.name
                  : projects.find((project) => project._id === task.project)?.name
                    || 'Project'}
                <span>Project assignment cannot be changed here.</span>
              </p>
            </div>
          )}

          <label className="form-field">
            <span>Description <span className="field-optional">Optional</span></span>
            <textarea
              maxLength={1000}
              name="description"
              onChange={handleChange}
              rows={3}
              value={form.description}
            />
          </label>

          <div className="form-field-row">
            <label className="form-field">
              <span>Priority</span>
              <select
                name="priority"
                onChange={handleChange}
                value={form.priority}
              >
                {taskPriorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority[0].toUpperCase() + priority.slice(1)}
                  </option>
                ))}
              </select>
            </label>
            {task && (
              <label className="form-field">
                <span>Status</span>
                <select
                  name="status"
                  onChange={handleChange}
                  value={form.status}
                >
                  {taskStatuses.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <label className="form-field">
            <span>Deadline <span className="field-optional">Optional</span></span>
            <input
              name="deadline"
              onChange={handleChange}
              type="date"
              value={form.deadline}
            />
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="dialog-actions">
            <button
              className="secondary-button"
              disabled={submitting}
              onClick={onCancel}
              type="button"
            >
              Cancel
            </button>
            <button className="primary-button" disabled={submitting} type="submit">
              {submitting ? 'Saving...' : task ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default TaskForm
