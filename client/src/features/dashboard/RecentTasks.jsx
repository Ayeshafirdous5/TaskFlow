import { CalendarDays, ListTodo } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/EmptyState'
import {
  formatDashboardDate,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from './dashboardStats'

function getTaskProjectName(task, projects) {
  if (typeof task.project === 'object' && task.project?.name) {
    return task.project.name
  }

  const projectId =
    typeof task.project === 'string' ? task.project : task.project?._id
  return projects.find((project) => project._id === projectId)?.name
    || 'Project unavailable'
}

function RecentTasks({ tasks, projects }) {
  return (
    <section className="dashboard-panel recent-tasks-panel">
      <header className="panel-heading">
        <div>
          <h2>Recent tasks</h2>
          <p>Your most recently created tasks</p>
        </div>
        {tasks.length > 0 && (
          <Link className="panel-link" to="/tasks">
            View all
          </Link>
        )}
      </header>
      {tasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="No tasks to show"
          description="Tasks from your projects will appear here."
        />
      ) : (
        <ul className="recent-task-list">
          {tasks.map((task) => {
            const status = TASK_STATUSES.find(
              (item) => item.value === task.status,
            )
            const priority = TASK_PRIORITIES.find(
              (item) => item.value === task.priority,
            )
            const deadline = formatDashboardDate(task.deadline)

            return (
              <li className="recent-task-row" key={task._id}>
                <span
                  aria-hidden="true"
                  className="recent-task-status-dot"
                  style={{
                    backgroundColor: status?.color || 'var(--color-muted)',
                  }}
                />
                <div className="recent-task-main">
                  <strong>{task.title}</strong>
                  <span>{getTaskProjectName(task, projects)}</span>
                </div>
                <span className="recent-task-status">
                  {status?.label || task.status || 'Unknown'}
                </span>
                <span className={`recent-task-priority recent-priority-${task.priority || 'unknown'}`}>
                  {priority?.label || task.priority || 'Unknown'}
                </span>
                {deadline && (
                  <span className="recent-task-deadline">
                    <CalendarDays size={14} />
                    {deadline}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default RecentTasks
