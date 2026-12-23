import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { PROFILE } from '../../data/profile'
import { HEADER_NAV_ITEMS } from '../../data/sections'
import { useTheme } from '../../hooks/useTheme'
import {
  MOTION_DURATION,
  MOTION_EASE,
  getInteractiveMotion,
} from '../../lib/motion'
import ThemeToggle from '../ui/ThemeToggle'

const NAV_LINKS = HEADER_NAV_ITEMS

/**
 * Responsive sticky navigation bar featuring the Ashwin Bolne wordmark,
 * scroll-aware active indicators, dark/light theme toggle, and accessible drawer.
 */
export default function Navbar({ currentRoute, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('hero')
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef(null)
  const toggleButtonRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const toggleMotion = getInteractiveMotion(prefersReducedMotion, 0)
  const { theme, toggleTheme } = useTheme()

  const isOnInsightsRoute =
    currentRoute?.name === 'insights' || currentRoute?.name === 'article'
  const effectiveActiveId = isOnInsightsRoute ? 'insights' : activeId

  const handleLinkClick = (event, item) => {
    const isModifiedClick =
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey

    if (item.href && onNavigate && !isModifiedClick) {
      event.preventDefault()
      setMobileOpen(false)
      onNavigate(item.href)
      return
    }

    if (isOnInsightsRoute && onNavigate && !isModifiedClick) {
      event.preventDefault()
      setActiveId(item.id)
      setMobileOpen(false)
      onNavigate('/', { hash: item.id === 'hero' ? '' : item.id })
      return
    }

    setActiveId(item.id)
    setMobileOpen(false)
  }

  useEffect(() => {
    let rafId = 0

    const updateScrollState = () => {
      rafId = 0
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 12)

      if (isOnInsightsRoute) return

      const headerHeight = headerRef.current?.offsetHeight ?? 64
      const readingLine = headerHeight + 96
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40

      const sectionLinks = NAV_LINKS.filter((item) => !item.href)

      if (nearBottom) {
        const lastId = sectionLinks[sectionLinks.length - 1]?.id
        if (lastId) {
          setActiveId((prev) => (prev === lastId ? prev : lastId))
        }
        return
      }

      let currentId = sectionLinks[0]?.id ?? 'hero'
      for (const item of sectionLinks) {
        const section = document.getElementById(item.id)
        if (!section) continue
        if (section.getBoundingClientRect().top <= readingLine) {
          currentId = item.id
        } else {
          break
        }
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId))
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState)
      }
    }

    updateScrollState()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [isOnInsightsRoute])

  useEffect(() => {
    if (!mobileOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        toggleButtonRef.current?.focus()
      }
    }

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false)
      }
    }

    const desktopMedia = window.matchMedia('(min-width: 1280px)')
    const handleMediaChange = (event) => {
      if (event.matches) {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    desktopMedia.addEventListener('change', handleMediaChange)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      desktopMedia.removeEventListener('change', handleMediaChange)
    }
  }, [mobileOpen])

  const drawerTransition = {
    duration: prefersReducedMotion ? 0.12 : 0.22,
    ease: MOTION_EASE,
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-250 ${
        isScrolled
          ? 'border-edge-accent/30 bg-surface-glass shadow-[0_12px_36px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-edge-subtle bg-canvas/75 backdrop-blur-md'
      }`}
    >
      <span
        aria-hidden="true"
        className={`holo-top-hairline pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-300 ${
          isScrolled ? 'opacity-100' : 'opacity-45'
        }`}
      />
      <nav
        aria-label="Primary navigation"
        className="container-shell flex h-16 items-center justify-between gap-6"
      >
        <a
          href={isOnInsightsRoute ? '/' : '#hero'}
          onClick={(event) => handleLinkClick(event, { id: 'hero' })}
          className="group inline-flex shrink-0 items-center gap-2.5 font-display text-sm font-semibold tracking-tight whitespace-nowrap text-ink-primary transition-colors duration-200 hover:text-accent-emerald-bright sm:text-base"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-accent-emerald-bright"
          >
            <polygon
              points="12,2.5 20,7 20,17 12,21.5 4,17 4,7"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeOpacity="0.85"
            />
            <circle cx="12" cy="12" r="2.75" fill="var(--accent-teal-bright)" />
          </svg>
          <span>{PROFILE.name}</span>
        </a>

        {/* Desktop navigation + theme toggle */}
        <div className="hidden items-center gap-3 xl:flex">
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((item) => {
              const isActive = effectiveActiveId === item.id
              const linkHref =
                item.href ?? (isOnInsightsRoute ? `/#${item.id}` : `#${item.id}`)
              return (
                <li key={item.id}>
                  <a
                    href={linkHref}
                    onClick={(event) => handleLinkClick(event, item)}
                    aria-current={
                      isActive ? (item.href ? 'page' : 'location') : undefined
                    }
                    className={`group relative inline-flex items-center rounded-md px-2.5 py-2 text-[0.875rem] leading-none font-medium tracking-[0.005em] whitespace-nowrap transition-[color,background-color] duration-200 ${
                      isActive
                        ? 'bg-accent-emerald-soft/75 text-accent-emerald-bright'
                        : 'text-ink-primary/75 hover:bg-accent-emerald-soft/50 hover:text-accent-emerald-bright'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-2.5 bottom-0.5 h-[2px] origin-left rounded-full bg-linear-to-r from-accent-emerald-bright via-accent-teal-bright to-cyan-400 transition-transform duration-200 ease-out ${
                        isActive
                          ? 'scale-x-100 shadow-[0_0_8px_rgba(52,211,153,0.65)]'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <span
            aria-hidden="true"
            className="h-5 w-px bg-edge-default"
          />

          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>

        {/* Mobile / tablet controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />

          <m.button
            ref={toggleButtonRef}
            type="button"
            {...toggleMotion}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-edge-default bg-surface text-ink-primary transition-colors duration-200 hover:border-edge-strong hover:bg-surface-elevated"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </m.button>
        </div>
      </nav>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-navigation"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
            }
            animate={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
            }
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
            }
            transition={drawerTransition}
            className="absolute inset-x-0 top-full border-b border-edge-default bg-canvas-subtle/95 shadow-elevated backdrop-blur-md xl:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="container-shell flex flex-col gap-1 py-4">
                {NAV_LINKS.map((item, index) => {
                  const isActive = effectiveActiveId === item.id
                  const linkHref =
                    item.href ??
                    (isOnInsightsRoute ? `/#${item.id}` : `#${item.id}`)
                  return (
                    <m.li
                      key={item.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, x: -6 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: MOTION_DURATION.fast,
                        ease: MOTION_EASE,
                        delay: prefersReducedMotion ? 0 : index * 0.025,
                      }}
                    >
                      <a
                        href={linkHref}
                        onClick={(event) => handleLinkClick(event, item)}
                        aria-current={
                          isActive
                            ? item.href
                              ? 'page'
                              : 'location'
                            : undefined
                        }
                        className={`flex items-center justify-between gap-3 rounded-md px-3.5 py-2.5 text-[0.9375rem] font-medium transition-colors duration-200 ${
                          isActive
                            ? 'bg-surface-elevated text-ink-primary'
                            : 'text-ink-primary/80 hover:bg-accent-emerald-soft/60 hover:text-accent-emerald-bright'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald-bright"
                          />
                        )}
                      </a>
                    </m.li>
                  )
                })}
              </ul>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}