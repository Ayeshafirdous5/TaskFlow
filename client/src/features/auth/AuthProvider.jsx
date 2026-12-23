import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import AuthContext from './AuthContext'
import {
  getCurrentUser,
  loginRequest,
  logoutRequest,
  registerRequest,
} from '../../api/authApi'
import { getApiErrorMessage } from '../../api/http'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sessionError, setSessionError] = useState('')

  const loadSession = useCallback(async () => {
    setLoading(true)
    setSessionError('')

    try {
      const response = await getCurrentUser()
      setUser(response.data.data)
    } catch (error) {
      setUser(null)
      if (error.response?.status !== 401) {
        setSessionError(getApiErrorMessage(error))
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    getCurrentUser()
      .then((response) => {
        if (active) setUser(response.data.data)
      })
      .catch((error) => {
        if (!active) return

        setUser(null)
        if (error.response?.status !== 401) {
          setSessionError(getApiErrorMessage(error))
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (credentials) => {
    const response = await loginRequest(credentials)
    setUser(response.data.data)
    setSessionError('')
    return response.data.data
  }, [])

  const register = useCallback(async (account) => {
    await registerRequest(account)
    const response = await loginRequest({
      email: account.email,
      password: account.password,
    })
    setUser(response.data.data)
    setSessionError('')
    return response.data.data
  }, [])

  const logout = useCallback(async () => {
    await logoutRequest()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      sessionError,
      retrySession: loadSession,
      login,
      register,
      logout,
    }),
    [user, loading, sessionError, loadSession, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
