import { Menu, Moon, Sun } from 'lucide-react'

function Topbar({ title, user, theme, onToggleTheme, onOpenSidebar }) {
  const displayName = user?.fullName || user?.username || 'Account'
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <header className="app-topbar">
      <div className="topbar-title-group">
        <button
          aria-label="Open navigation"
          className="menu-toggle"
          onClick={onOpenSidebar}
          type="button"
        >
          <Menu size={21} />
        </button>
        <div>
          <p className="topbar-eyebrow">TASKFLOW / WORKSPACE</p>
          <h1>{title}</h1>
        </div>
      </div>

      <div className="topbar-actions">
        <button
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          className="theme-toggle"
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          type="button"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <div className="topbar-user">
          <span className="user-avatar" aria-hidden="true">{initials}</span>
          <span className="topbar-user-copy">
            <span className="topbar-user-name">{displayName}</span>
            {user?.email && (
              <span className="topbar-user-email">{user.email}</span>
            )}
          </span>
        </div>
      </div>
    </header>
  )
}

export default Topbar
