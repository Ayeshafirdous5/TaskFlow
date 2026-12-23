import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react'
import ThemeContext from './ThemeContext'

const THEME_STORAGE_KEY = 'taskflow-theme'

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)
  const selectTheme = useCallback((nextTheme) => {
    if (nextTheme === 'light' || nextTheme === 'dark') {
      setTheme(nextTheme)
    }
  }, [])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      setTheme: selectTheme,
      toggleTheme: () =>
        setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light'),
    }),
    [theme, selectTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
