import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { getApiErrorMessage } from '../api/http'
import { useAuth } from '../hooks/useAuth'
import useTheme from '../hooks/useTheme'
import { WorkspaceDataProvider } from '../features/workspace/WorkspaceDataProvider'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

const pageTitles = {
  '/': 'Dashboard',
  '/projects': 'Projects',
  '/tasks': 'Tasks',
  '/settings': 'Settings',
}

function AppShellContent() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const [logoutPending, setLogoutPending] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [mobileOpen])

  const handleLogout = async () => {
    if (logoutPending) return

    setLogoutPending(true)
    setLogoutError('')

    try {
      await logout()
    } catch (error) {
      setLogoutError(getApiErrorMessage(error))
    } finally {
      setLogoutPending(false)
    }
  }

  return (
    <div className="app-shell">
      <Sidebar
        logoutError={logoutError}
        logoutPending={logoutPending}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onLogout={handleLogout}
      />
      <div className="app-main">
        <Topbar
          onOpenSidebar={() => setMobileOpen(true)}
          onToggleTheme={toggleTheme}
          theme={theme}
          title={pageTitles[location.pathname] || 'Workspace'}
          user={user}
        />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function AppShell() {
  return (
    <WorkspaceDataProvider>
      <AppShellContent />
    </WorkspaceDataProvider>
  )
}

export default AppShell
