import { Moon, Sun } from 'lucide-react'
import useTheme from '../../hooks/useTheme'

function SettingsPage() {
  const { theme, setTheme } = useTheme()

  return (
    <section className="management-page settings-page">
      <div className="welcome-copy">
        <p className="eyebrow">PREFERENCES</p>
        <h2>Workspace settings</h2>
        <p>
          Choose how TaskFlow looks on this device.
        </p>
      </div>
      <section aria-labelledby="appearance-heading" className="settings-card">
        <div>
          <h3 id="appearance-heading">Appearance</h3>
          <p>Your selection is saved in this browser and applies across refreshes.</p>
        </div>
        <div aria-label="Color theme" className="theme-choice-group" role="group">
          <button
            aria-pressed={theme === 'light'}
            className={`theme-choice${theme === 'light' ? ' theme-choice-active' : ''}`}
            onClick={() => setTheme('light')}
            type="button"
          >
            <Sun size={18} />
            <span>Light</span>
          </button>
          <button
            aria-pressed={theme === 'dark'}
            className={`theme-choice${theme === 'dark' ? ' theme-choice-active' : ''}`}
            onClick={() => setTheme('dark')}
            type="button"
          >
            <Moon size={18} />
            <span>Dark</span>
          </button>
        </div>
      </section>
    </section>
  )
}

export default SettingsPage
