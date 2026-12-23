import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ListTodo, Plus, Search } from 'lucide-react'
import { createTask, deleteTask, updateTask } from '../../api/tasksApi'
import ConfirmDialog from '../../components/ConfirmDialog'
import EmptyState from '../../components/EmptyState'
import ErrorMessage from '../../components/ErrorMessage'
import LoadingState from '../../components/LoadingState'
import { getApiErrorMessage } from '../../api/http'
import useWorkspaceData from '../../hooks/useWorkspaceData'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'

const taskStatuses = [
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'review', label: 'In review' },
  { value: 'done', label: 'Done' },
]

const taskPriorities = ['low', 'medium', 'high']

function getProjectId(task) {
  return typeof task.project === 'string' ? task.project : task.project?._id
}

function TasksPage() {
  const {
    projects,
    tasks,
    setTasks,
    loading,
    error,
    refreshWorkspace,
  } = useWorkspaceData()
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [updatingTaskIds, setUpdatingTaskIds] = useState(() => new Set())
  const [actionError, setActionError] = useState('')

  const projectFilter = searchParams.get('projectId') || 'all'
  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase()

    return tasks.filter((task) => {
      const projectId = getProjectId(task)
      const projectName = task.project?.name
        || projects.find((project) => project._id === projectId)?.name
        || ''
      const matchesProject =
        projectFilter === 'all' || projectId === projectFilter
      const matchesStatus =
        statusFilter === 'all' || task.status === statusFilter
      const matchesPriority =
        priorityFilter === 'all' || task.priority === priorityFilter
      const matchesSearch =
        !query
        || task.title.toLowerCase().includes(query)
        || task.description?.toLowerCase().includes(query)
        || projectName.toLowerCase().includes(query)

      return matchesProject && matchesStatus && matchesPriority && matchesSearch
    })
  }, [tasks, projects, projectFilter, statusFilter, priorityFilter, search])

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('all')
    setPriorityFilter('all')
    setSearchParams({}, { replace: true })
  }

  const setProject = (projectId) => {
    const nextParams = new URLSearchParams(searchParams)
    if (projectId === 'all') nextParams.delete('projectId')
    else nextParams.set('projectId', projectId)
    setSearchParams(nextParams, { replace: true })
  }

  const openCreateForm = () => {
    setEditingTask(null)
    setFormOpen(true)
    setActionError('')
  }

  const openEditForm = (task) => {
    setEditingTask(task)
    setFormOpen(true)
    setActionError('')
  }

  const handleSaveTask = async (taskData) => {
    if (editingTask) {
      const response = await updateTask(editingTask._id, taskData)
      const updatedTask = response.data.data
      setTasks((currentTasks) => currentTasks.map((task) => (
        task._id === editingTask._id
          ? { ...task, ...updatedTask, project: task.project }
          : task
      )))
    } else {
      await createTask(taskData)
      await refreshWorkspace()
    }
  }

  const updateTaskField = async (task, updates) => {
    if (updatingTaskIds.has(task._id)) return

    const previousTask = task
    setActionError('')
    setUpdatingTaskIds((current) => new Set(current).add(task._id))
    setTasks((currentTasks) => currentTasks.map((item) => (
      item._id === task._id ? { ...item, ...updates } : item
    )))

    try {
      const response = await updateTask(task._id, updates)
      const updatedTask = response.data.data
      setTasks((currentTasks) => currentTasks.map((item) => (
        item._id === task._id
          ? { ...item, ...updatedTask, project: item.project }
          : item
      )))
    } catch (requestError) {
      setTasks((currentTasks) => currentTasks.map((item) => (
        item._id === task._id ? previousTask : item
      )))
      setActionError(getApiErrorMessage(requestError))
    } finally {
      setUpdatingTaskIds((current) => {
        const next = new Set(current)
        next.delete(task._id)
        return next
      })
    }
  }

  const handleDeleteTask = async () => {
    if (!taskToDelete || deleting) return

    setDeleting(true)
    setActionError('')
    try {
      await deleteTask(taskToDelete._id)
      setTaskToDelete(null)
      await refreshWorkspace()
    } catch (requestError) {
      setActionError(getApiErrorMessage(requestError))
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return <LoadingState message="Loading your tasks..." />
  }

  return (
    <section className="management-page tasks-page">
      <header className="management-heading">
        <div>
          <p className="eyebrow">KEEP WORK MOVING</p>
          <h2>Tasks</h2>
          <p>Search, prioritize and update work across your projects.</p>
        </div>
        <button
          className="primary-button heading-action"
          disabled={projects.length === 0}
          onClick={openCreateForm}
          type="button"
        >
          <Plus size={18} />
          New task
        </button>
      </header>

      {projects.length === 0 && !error && (
        <p className="inline-notice">Create a project before adding tasks.</p>
      )}
      {error && (
        <ErrorMessage
          message={error}
          onRetry={() => refreshWorkspace(true)}
        />
      )}
      {actionError && <ErrorMessage message={actionError} />}

      <div className="task-toolbar">
        <label className="search-field">
          <Search size={17} aria-hidden="true" />
          <input
            aria-label="Search tasks"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks or projects"
            type="search"
            value={search}
          />
        </label>
        <label className="filter-field">
          <span>Project</span>
          <select
            onChange={(event) => setProject(event.target.value)}
            value={projectFilter}
          >
            <option value="all">All projects</option>
            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>
        </label>
        <label className="filter-field">
          <span>Status</span>
          <select
            onChange={(event) => setStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="all">All statuses</option>
            {taskStatuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </label>
        <label className="filter-field">
          <span>Priority</span>
          <select
            onChange={(event) => setPriorityFilter(event.target.value)}
            value={priorityFilter}
          >
            <option value="all">All priorities</option>
            {taskPriorities.map((priority) => (
              <option key={priority} value={priority}>
                {priority[0].toUpperCase() + priority.slice(1)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {!error && tasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title={projects.length ? 'No tasks yet' : 'Projects needed first'}
          description={projects.length
            ? 'Create your first task to see it in this workspace.'
            : 'Create a project to start organizing tasks.'}
          action={projects.length === 0 ? (
            <Link className="primary-button empty-action" to="/projects">
              Go to projects
            </Link>
          ) : (
            <button className="primary-button empty-action" onClick={openCreateForm} type="button">
              <Plus size={17} /> Create a task
            </button>
          )}
        />
      ) : !error && filteredTasks.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching tasks"
          description="Try changing your search or filters."
          action={
            <button className="secondary-button empty-action" onClick={clearFilters} type="button">
              Clear filters
            </button>
          }
        />
      ) : (
        <div className="task-list">
          {filteredTasks.map((task) => {
            const projectId = getProjectId(task)
            const project = typeof task.project === 'object'
              ? task.project
              : projects.find((item) => item._id === projectId)

            return (
              <TaskCard
                key={task._id}
                onDelete={setTaskToDelete}
                onEdit={openEditForm}
                onPriorityChange={(currentTask, priority) =>
                  updateTaskField(currentTask, { priority })}
                onStatusChange={(currentTask, status) =>
                  updateTaskField(currentTask, { status })}
                project={project}
                task={task}
                updating={updatingTaskIds.has(task._id)}
              />
            )
          })}
        </div>
      )}

      {formOpen && (
        <TaskForm
          key={editingTask?._id || 'new-task'}
          onCancel={() => setFormOpen(false)}
          onSubmit={handleSaveTask}
          projects={projects}
          task={editingTask}
        />
      )}

      {taskToDelete && (
        <ConfirmDialog
          description={`“${taskToDelete.title}” will be permanently deleted.`}
          onCancel={() => setTaskToDelete(null)}
          onConfirm={handleDeleteTask}
          pending={deleting}
          title="Delete task?"
        />
      )}
    </section>
  )
}

export default TasksPage
