import {
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Settings,
  X,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import ErrorMessage from './ErrorMessage'

const navigationItems = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Tasks', to: '/tasks', icon: ListTodo },
]

function Sidebar({
  mobileOpen,
  onClose,
  onLogout,
  logoutError,
  logoutPending,
}) {
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="sidebar-backdrop"
          onClick={onClose}
          type="button"
        />
      )}
      <aside className={`app-sidebar${mobileOpen ? ' app-sidebar-open' : ''}`}>
        <div className="sidebar-heading">
          <Link className="sidebar-brand" onClick={onClose} to="/">
            <span className="brand-mark" aria-hidden="true">T</span>
            <span>TaskFlow</span>
          </Link>
          <button
            aria-label="Close navigation"
            className="sidebar-close"
            onClick={onClose}
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-section-label">WORKSPACE</p>
        <nav aria-label="Primary navigation" className="sidebar-nav">
          {navigationItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              className={({ isActive }) =>
                `sidebar-link${isActive ? ' sidebar-link-active' : ''}`
              }
              end={to === '/'}
              key={to}
              onClick={onClose}
              to={to}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <p className="sidebar-section-label sidebar-section-secondary">
          PREFERENCES
        </p>
        <nav aria-label="Preferences" className="sidebar-nav">
          <NavLink
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' sidebar-link-active' : ''}`
            }
            onClick={onClose}
            to="/settings"
          >
            <Settings size={19} strokeWidth={1.8} />
            <span>Settings</span>
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          {logoutError && (
            <ErrorMessage
              compact
              message={logoutError}
              onRetry={onLogout}
              retryLabel="Retry sign out"
            />
          )}
          <button
            className="sidebar-logout"
            disabled={logoutPending}
            onClick={onLogout}
            type="button"
          >
            <LogOut size={18} strokeWidth={1.8} />
            <span>{logoutPending ? 'Signing out...' : 'Sign out'}</span>
          </button>
          <p className="sidebar-version">Your work, in flow.</p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
