import { CheckCircle2, ListTodo, ShieldCheck } from 'lucide-react'
import AuthForm from './AuthForm'

function AuthPage({ mode }) {
  const isRegister = mode === 'register'

  return (
    <main className="auth-page">
      <section className="auth-aside" aria-label="TaskFlow overview">
        <a className="brand" href="/" aria-label="TaskFlow home">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>TaskFlow</span>
        </a>
        <div className="aside-copy">
          <span className="aside-tag">YOUR WORK, IN FLOW</span>
          <h1>Make room for meaningful work.</h1>
          <p>
            Bring projects and priorities together in one calm, focused
            workspace.
          </p>
          <ul className="benefit-list">
            <li><CheckCircle2 size={18} /> Keep every project on track</li>
            <li><ListTodo size={18} /> See what needs your attention</li>
            <li><ShieldCheck size={18} /> Your account stays yours</li>
          </ul>
        </div>
        <p className="aside-footer">A clearer way to move work forward.</p>
      </section>

      <section className="auth-panel">
        <div className="mobile-brand">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>TaskFlow</span>
        </div>
        <div className="auth-card">
          <p className="eyebrow">{isRegister ? 'GET STARTED' : 'WELCOME BACK'}</p>
          <h2>{isRegister ? 'Create your account' : 'Sign in to TaskFlow'}</h2>
          <p className="auth-description">
            {isRegister
              ? 'Start organizing your projects and tasks.'
              : 'Enter your details to continue to your workspace.'}
          </p>
          <AuthForm mode={mode} />
        </div>
        <p className="panel-footer">TaskFlow · Project management made clear</p>
      </section>
    </main>
  )
}

export default AuthPage
