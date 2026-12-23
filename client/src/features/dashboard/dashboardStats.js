export const TASK_STATUSES = [
  { value: 'todo', label: 'To do', color: 'var(--chart-todo)' },
  { value: 'in-progress', label: 'In progress', color: 'var(--chart-progress)' },
  { value: 'review', label: 'In review', color: 'var(--chart-review)' },
  { value: 'done', label: 'Done', color: 'var(--chart-done)' },
]

export const TASK_PRIORITIES = [
  { value: 'low', label: 'Low', color: 'var(--chart-low)' },
  { value: 'medium', label: 'Medium', color: 'var(--chart-medium)' },
  { value: 'high', label: 'High', color: 'var(--chart-high)' },
]

function getTaskProjectId(task) {
  return typeof task.project === 'string' ? task.project : task.project?._id
}

function getTime(value) {
  if (!value) return 0
  const timestamp = new Date(value).getTime()
  return Number.isNaN(timestamp) ? 0 : timestamp
}

export function calculateDashboardStats(projects, tasks) {
  const projectList = Array.isArray(projects) ? projects : []
  const taskList = Array.isArray(tasks) ? tasks : []
  const statusCounts = new Map(TASK_STATUSES.map(({ value }) => [value, 0]))
  const priorityCounts = new Map(TASK_PRIORITIES.map(({ value }) => [value, 0]))
  const projectCounts = new Map(projectList.map((project) => [project._id, 0]))
  let completedTasks = 0
  let pendingTasks = 0

  taskList.forEach((task) => {
    if (statusCounts.has(task.status)) {
      statusCounts.set(task.status, statusCounts.get(task.status) + 1)
    }

    if (priorityCounts.has(task.priority)) {
      priorityCounts.set(task.priority, priorityCounts.get(task.priority) + 1)
    }

    if (task.status === 'done') completedTasks += 1
    if (['todo', 'in-progress', 'review'].includes(task.status)) {
      pendingTasks += 1
    }

    const projectId = getTaskProjectId(task)
    if (projectCounts.has(projectId)) {
      projectCounts.set(projectId, projectCounts.get(projectId) + 1)
    }
  })

  return {
    totalProjects: projectList.length,
    totalTasks: taskList.length,
    completedTasks,
    pendingTasks,
    statusDistribution: TASK_STATUSES.map((status) => ({
      ...status,
      count: statusCounts.get(status.value),
    })),
    priorityDistribution: TASK_PRIORITIES.map((priority) => ({
      ...priority,
      count: priorityCounts.get(priority.value),
    })),
    projectDistribution: projectList.map((project) => ({
      id: project._id,
      name: project.name,
      count: projectCounts.get(project._id),
    })),
    recentTasks: [...taskList]
      .sort((left, right) => getTime(right.createdAt) - getTime(left.createdAt))
      .slice(0, 5),
  }
}

export function formatDashboardDate(value) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null

  return date.toLocaleDateString(undefined, {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
