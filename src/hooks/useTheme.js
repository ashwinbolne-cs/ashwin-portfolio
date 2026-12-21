import { useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'portfolio-theme'
const THEME_META_COLORS = {
  dark: '#0c0f0e',
  light: '#f5f7f6',
}

function getStoredTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  const stored = getStoredTheme()
  if (stored) {
    return stored
  }

  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light'
  }

  return 'dark'
}

function applyTheme(theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', THEME_META_COLORS[theme])
  }
}

/**
 * Manages dark/light theme state defaulting to dark mode, respecting saved
 * localStorage preferences and system preference when no choice is saved.
 */
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: light)')
    if (!media) return undefined

    const handleSystemChange = (event) => {
      if (getStoredTheme()) return
      setTheme(event.matches ? 'light' : 'dark')
    }

    media.addEventListener('change', handleSystemChange)
    return () => {
      media.removeEventListener('change', handleSystemChange)
    }
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next)
      } catch {
        // Ignore storage write failures (e.g. private browsing restrictions).
      }
      return next
    })
  }

  return { theme, toggleTheme }
}