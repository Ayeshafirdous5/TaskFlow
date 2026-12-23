import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { getProjects } from '../../api/projectsApi'
import { getTasks } from '../../api/tasksApi'
import { getApiErrorMessage } from '../../api/http'
import WorkspaceDataContext from './WorkspaceDataContext'

export function WorkspaceDataProvider({ children }) {
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refreshWorkspace = useCallback(async (showLoading = false) => {
    if (showLoading) setLoading(true)
    setError('')

    try {
      const [projectsResponse, tasksResponse] = await Promise.all([
        getProjects(),
        getTasks(),
      ])
      setProjects(projectsResponse.data.data)
      setTasks(tasksResponse.data.data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      if (showLoading) setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    Promise.all([getProjects(), getTasks()])
      .then(([projectsResponse, tasksResponse]) => {
        if (!active) return
        setProjects(projectsResponse.data.data)
        setTasks(tasksResponse.data.data)
      })
      .catch((requestError) => {
        if (active) setError(getApiErrorMessage(requestError))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const value = useMemo(
    () => ({
      projects,
      tasks,
      setTasks,
      loading,
      error,
      refreshWorkspace,
    }),
    [projects, tasks, loading, error, refreshWorkspace],
  )

  return (
    <WorkspaceDataContext.Provider value={value}>
      {children}
    </WorkspaceDataContext.Provider>
  )
}
