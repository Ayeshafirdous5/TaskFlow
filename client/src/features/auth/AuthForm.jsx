import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '../../api/http'
import { useAuth } from '../../hooks/useAuth'

function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const navigate = useNavigate()
  const { login, register } = useAuth()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  })
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrorMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      if (isRegister) {
        await register({
          username: form.username.trim(),
          email: form.email.trim(),
          password: form.password,
        })
      } else {
        await login({
          email: form.email.trim(),
          password: form.password,
        })
      }

      navigate('/', { replace: true })
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {isRegister && (
        <label className="form-field">
          <span>Name</span>
          <input
            autoComplete="username"
            maxLength={50}
            minLength={2}
            name="username"
            onChange={handleChange}
            placeholder="Your name"
            required
            value={form.username}
          />
        </label>
      )}

      <label className="form-field">
        <span>Email address</span>
        <input
          autoComplete="email"
          name="email"
          onChange={handleChange}
          placeholder="you@example.com"
          required
          type="email"
          value={form.email}
        />
      </label>

      <label className="form-field">
        <span>Password</span>
        <input
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          maxLength={128}
          minLength={6}
          name="password"
          onChange={handleChange}
          placeholder="At least 6 characters"
          required
          type="password"
          value={form.password}
        />
      </label>

      {errorMessage && (
        <p className="form-error" role="alert">
          {errorMessage}
        </p>
      )}

      <button className="primary-button" disabled={isSubmitting} type="submit">
        {isSubmitting
          ? isRegister
            ? 'Creating account...'
            : 'Signing in...'
          : isRegister
            ? 'Create account'
            : 'Sign in'}
      </button>

      <p className="auth-switch">
        {isRegister ? 'Already have an account?' : 'New to TaskFlow?'}{' '}
        <Link to={isRegister ? '/login' : '/register'}>
          {isRegister ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </form>
  )
}

export default AuthForm
