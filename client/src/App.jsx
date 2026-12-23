import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import ErrorMessage from './components/ErrorMessage'
import LoadingState from './components/LoadingState'
import AppShell from './components/AppShell'
import { useAuth } from './hooks/useAuth'
import LoginPage from './features/auth/LoginPage'
import RegisterPage from './features/auth/RegisterPage'
import ProtectedRoute from './app/ProtectedRoute'
import SettingsPage from './features/settings/SettingsPage'
import ProjectsPage from './features/projects/ProjectsPage'
import TasksPage from './features/tasks/TasksPage'
import './App.css'

const DashboardPage = lazy(() => import('./features/dashboard/DashboardPage'))

function App() {
  const { loading, user, sessionError, retrySession } = useAuth()

  if (loading) {
    return <LoadingState fullPage message="Checking your session..." />
  }

  if (sessionError) {
    return (
      <main className="session-state">
        <ErrorMessage message={sessionError} onRetry={retrySession} />
      </main>
    )
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route
        path="/register"
        element={user ? <Navigate to="/" replace /> : <RegisterPage />}
      />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route
            index
            element={
              <Suspense fallback={<LoadingState message="Loading dashboard..." />}>
                <DashboardPage />
              </Suspense>
            }
          />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
