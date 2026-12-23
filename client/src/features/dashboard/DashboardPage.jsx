import { useMemo } from 'react'
import {
  CheckCircle2,
  FolderKanban,
  ListTodo,
  Timer,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/EmptyState'
import ErrorMessage from '../../components/ErrorMessage'
import LoadingState from '../../components/LoadingState'
import useWorkspaceData from '../../hooks/useWorkspaceData'
import DistributionChart from './DistributionChart'
import ProjectTaskChart from './ProjectTaskChart'
import RecentTasks from './RecentTasks'
import { calculateDashboardStats } from './dashboardStats'

function DashboardPage() {
  const {
    projects,
    tasks,
    loading,
    error,
    refreshWorkspace,
  } = useWorkspaceData()
  const stats = useMemo(
    () => calculateDashboardStats(projects, tasks),
    [projects, tasks],
  )

  if (loading) {
    return <LoadingState message="Loading your dashboard..." />
  }

  if (error && projects.length === 0 && tasks.length === 0) {
    return (
      <section className="dashboard-page dashboard-error-page">
        <header className="dashboard-heading">
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h2>Dashboard</h2>
        </header>
        <ErrorMessage
          message={error}
          onRetry={() => refreshWorkspace(true)}
        />
      </section>
    )
  }

  const metrics = [
    {
      label: 'Total projects',
      value: stats.totalProjects,
      detail: 'Your active workspaces',
      icon: FolderKanban,
      tone: 'green',
    },
    {
      label: 'Total tasks',
      value: stats.totalTasks,
      detail: 'Across all projects',
      icon: ListTodo,
      tone: 'blue',
    },
    {
      label: 'Completed tasks',
      value: stats.completedTasks,
      detail: 'Marked as done',
      icon: CheckCircle2,
      tone: 'purple',
    },
    {
      label: 'Pending tasks',
      value: stats.pendingTasks,
      detail: 'To do, in progress or review',
      icon: Timer,
      tone: 'amber',
    },
  ]

  return (
    <section className="dashboard-page">
      <header className="dashboard-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h2>Dashboard</h2>
          <p>A live overview of your projects and tasks.</p>
        </div>
        <Link className="dashboard-project-link" to="/projects">
          <FolderKanban size={16} />
          View projects
        </Link>
      </header>

      {error && (
        <ErrorMessage
          message={`${error} Showing the most recently loaded data.`}
          onRetry={() => refreshWorkspace(true)}
        />
      )}

      {projects.length === 0 && tasks.length === 0 && (
        <div className="dashboard-onboarding">
          <EmptyState
            icon={FolderKanban}
            title="Start with your first project"
            description="Create a project to organize tasks and see your workspace take shape."
            action={
              <Link className="primary-button empty-action" to="/projects">
                Create a project
              </Link>
            }
          />
        </div>
      )}

      <div className="dashboard-kpis">
        {metrics.map(({ label, value, detail, icon: Icon, tone }) => (
          <article className="kpi-card" key={label}>
            <span className={`kpi-icon kpi-icon-${tone}`} aria-hidden="true">
              <Icon size={19} strokeWidth={1.9} />
            </span>
            <p>{label}</p>
            <strong>{value}</strong>
            <span className="kpi-detail">{detail}</span>
          </article>
        ))}
      </div>

      <div className="dashboard-chart-grid">
        <DistributionChart
          data={stats.statusDistribution}
          description="Tasks grouped by their current status"
          emptyMessage="Create tasks to see status distribution."
          title="Task status"
        />
        <DistributionChart
          data={stats.priorityDistribution}
          description="Tasks grouped by their priority"
          emptyMessage="Create tasks to see priority distribution."
          title="Task priority"
        />
      </div>

      <ProjectTaskChart
        data={stats.projectDistribution}
        hasTasks={stats.totalTasks > 0}
      />

      <RecentTasks projects={projects} tasks={stats.recentTasks} />
    </section>
  )
}

export default DashboardPage
