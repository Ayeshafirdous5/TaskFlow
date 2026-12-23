import { useState } from 'react'
import { X } from 'lucide-react'
import { getApiErrorMessage } from '../../api/http'

function ProjectForm({ project, onCancel, onSubmit }) {
  const [form, setForm] = useState({
    name: project?.name || '',
    description: project?.description || '',
    color: /^#[0-9a-f]{6}$/i.test(project?.color || '')
      ? project.color
      : '#6366f1',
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

    try {
      await onSubmit({
        name: form.name.trim(),
        description: form.description.trim(),
        color: form.color,
      })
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
        aria-labelledby="project-form-title"
        aria-modal="true"
        className="form-dialog"
        role="dialog"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">{project ? 'PROJECT DETAILS' : 'NEW PROJECT'}</p>
            <h2 id="project-form-title">
              {project ? 'Edit project' : 'Create a project'}
            </h2>
          </div>
          <button
            aria-label="Close project form"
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
            <span>Project name</span>
            <input
              autoFocus
              maxLength={100}
              minLength={2}
              name="name"
              onChange={handleChange}
              required
              value={form.name}
            />
          </label>
          <label className="form-field">
            <span>Description <span className="field-optional">Optional</span></span>
            <textarea
              maxLength={500}
              name="description"
              onChange={handleChange}
              rows={4}
              value={form.description}
            />
          </label>
          <label className="form-field color-field">
            <span>Project color</span>
            <span className="color-control">
              <input
                aria-label="Project color"
                name="color"
                onChange={handleChange}
                type="color"
                value={form.color}
              />
              <span>{form.color.toUpperCase()}</span>
            </span>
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
              {submitting
                ? 'Saving...'
                : project
                  ? 'Save changes'
                  : 'Create project'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default ProjectForm
