import { ArrowUpRight, Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'

function ProjectCard({ project, taskCount, onEdit, onDelete }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span
          aria-label={`Project color ${project.color || '#6366f1'}`}
          className="project-color-mark"
          style={{ backgroundColor: project.color || '#6366f1' }}
        />
        <div className="card-actions">
          <button
            aria-label={`Edit ${project.name}`}
            className="icon-button"
            onClick={() => onEdit(project)}
            type="button"
          >
            <Pencil size={16} />
          </button>
          <button
            aria-label={`Delete ${project.name}`}
            className="icon-button icon-button-danger"
            onClick={() => onDelete(project)}
            type="button"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <h2>{project.name}</h2>
      <p className="project-description">
        {project.description || 'No description provided.'}
      </p>
      <div className="project-card-footer">
        <span>{taskCount} {taskCount === 1 ? 'task' : 'tasks'}</span>
        <Link
          aria-label={`View tasks in ${project.name}`}
          className="project-tasks-link"
          to={`/tasks?projectId=${project._id}`}
        >
          View tasks <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  )
}

export default ProjectCard
