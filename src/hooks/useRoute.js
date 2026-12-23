import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Parses a pathname into a lightweight route descriptor supporting:
 * - `/` -> { name: 'home' }
 * - `/insights` -> { name: 'insights' }
 * - `/insights/<slug>` -> { name: 'article', slug }
 */
export function parseRoute(pathname) {
  const cleaned = (pathname || '/').replace(/\/+$/, '') || '/'

  if (cleaned === '/insights') {
    return { name: 'insights', slug: null }
  }

  if (cleaned.startsWith('/insights/')) {
    const rawSlug = cleaned.slice('/insights/'.length)
    let slug = ''
    try {
      slug = decodeURIComponent(rawSlug)
    } catch {
      return { name: 'insights', slug: null }
    }
    if (slug && !slug.includes('/')) {
      return { name: 'article', slug }
    }
  }

  return { name: 'home', slug: null }
}

function readCurrentRoute() {
  if (typeof window === 'undefined') {
    return { name: 'home', slug: null }
  }
  return parseRoute(window.location.pathname)
}

function prefersReducedMotion() {
  return Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,
  )
}

/**
 * Lightweight History API router hook for single-page portfolio sections
 * plus dedicated `/insights` and `/insights/<slug>` views.
 */
export function useRoute() {
  const [route, setRoute] = useState(readCurrentRoute)
  const pendingHashRef = useRef('')

  useEffect(() => {
    const handlePopState = () => {
      pendingHashRef.current = window.location.hash.replace(/^#/, '')
      setRoute(readCurrentRoute())
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Perform hash scrolling after React commits the home route DOM
  useEffect(() => {
    const hash = pendingHashRef.current
    if (!hash || route.name !== 'home') return undefined

    let rafId = 0
    let attempts = 0
    const maxAttempts = 10

    const scrollToTarget = () => {
      const element = document.getElementById(hash)
      if (element) {
        pendingHashRef.current = ''
        element.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        })
        return
      }
      attempts += 1
      if (attempts < maxAttempts) {
        rafId = window.requestAnimationFrame(scrollToTarget)
      } else {
        pendingHashRef.current = ''
      }
    }

    rafId = window.requestAnimationFrame(scrollToTarget)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [route])

  const navigate = useCallback((target, options = {}) => {
    if (typeof window === 'undefined') return

    const { scrollToTop = true, hash = '' } = options
    const wasOnHome = parseRoute(window.location.pathname).name === 'home'
    const nextUrl = hash ? `${target}#${hash}` : target
    const currentUrl = `${window.location.pathname}${window.location.hash}`

    if (currentUrl !== nextUrl) {
      window.history.pushState(null, '', nextUrl)
    }

    const nextRoute = parseRoute(target)
    setRoute(nextRoute)

    if (hash) {
      if (nextRoute.name === 'home' && wasOnHome) {
        const element = document.getElementById(hash)
        if (element) {
          pendingHashRef.current = ''
          element.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          })
          return
        }
      }
      pendingHashRef.current = hash
      return
    }

    pendingHashRef.current = ''
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return { route, navigate }
}
