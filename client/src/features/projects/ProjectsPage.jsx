import { useState } from 'react'
import { FolderPlus, Plus } from 'lucide-react'
import { createProject, deleteProject, updateProject } from '../../api/projectsApi'
import { getApiErrorMessage } from '../../api/http'
import ConfirmDialog from '../../components/ConfirmDialog'
import EmptyState from '../../components/EmptyState'
import ErrorMessage from '../../components/ErrorMessage'
import LoadingState from '../../components/LoadingState'
import useWorkspaceData from '../../hooks/useWorkspaceData'
import ProjectCard from './ProjectCard'
import ProjectForm from './ProjectForm'

function getTaskProjectId(task) {
  return typeof task.project === 'string' ? task.project : task.project?._id
}

function ProjectsPage() {
  const { projects, tasks, loading, error, refreshWorkspace } =
    useWorkspaceData()
  const [editingProject, setEditingProject] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [projectToDelete, setProjectToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [actionError, setActionError] = useState('')

  const openCreateForm = () => {
    setEditingProject(null)
    setFormOpen(true)
    setActionError('')
  }

  const openEditForm = (project) => {
    setEditingProject(project)
    setFormOpen(true)
    setActionError('')
  }

  const handleSaveProject = async (projectData) => {
    if (editingProject) {
      await updateProject(editingProject._id, projectData)
    } else {
      await createProject(projectData)
    }

    await refreshWorkspace()
  }

  const handleDeleteProject = async () => {
    if (!projectToDelete || deleting) return

    setDeleting(true)
    setActionError('')
    try {
      await deleteProject(projectToDelete._id)
      setProjectToDelete(null)
      await refreshWorkspace()
    } catch (requestError) {
      setActionError(getApiErrorMessage(requestError))
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return <LoadingState message="Loading your projects..." />
  }

  return (
    <section className="management-page">
      <header className="management-heading">
        <div>
          <p className="eyebrow">ORGANIZE YOUR WORK</p>
          <h2>Projects</h2>
          <p>Group related tasks and keep each initiative moving.</p>
        </div>
        <button className="primary-button heading-action" onClick={openCreateForm} type="button">
          <Plus size={18} />
          New project
        </button>
      </header>

      {error && (
        <ErrorMessage
          message={error}
          onRetry={() => refreshWorkspace(true)}
        />
      )}
      {actionError && <ErrorMessage message={actionError} />}

      {!error && projects.length === 0 ? (
        <EmptyState
          icon={FolderPlus}
          title="No projects yet"
          description="Create your first project to give your tasks a home."
          action={
            <button className="primary-button empty-action" onClick={openCreateForm} type="button">
              <Plus size={17} /> Create a project
            </button>
          }
        />
      ) : (
        <div className="project-grid">
          {projects.map((project) => {
            const taskCount = tasks.filter(
              (task) => getTaskProjectId(task) === project._id,
            ).length

            return (
              <ProjectCard
                key={project._id}
                onDelete={setProjectToDelete}
                onEdit={openEditForm}
                project={project}
                taskCount={taskCount}
              />
            )
          })}
        </div>
      )}

      {formOpen && (
        <ProjectForm
          onCancel={() => setFormOpen(false)}
          onSubmit={handleSaveProject}
          project={editingProject}
        />
      )}

      {projectToDelete && (
        <ConfirmDialog
          description={`Deleting “${projectToDelete.name}” will also permanently delete its tasks.`}
          onCancel={() => setProjectToDelete(null)}
          onConfirm={handleDeleteProject}
          pending={deleting}
          title="Delete project?"
        />
      )}
    </section>
  )
}

export default ProjectsPage
