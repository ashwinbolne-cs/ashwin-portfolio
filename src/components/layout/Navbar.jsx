import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { NAV_ITEMS } from '../../data/sections'
import { MOTION_DURATION, MOTION_EASE, getInteractiveMotion } from '../../lib/motion'

/**
 * Responsive sticky navigation bar with desktop section links and a
 * smoothly animated, keyboard-accessible mobile/tablet navigation drawer.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleButtonRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const toggleMotion = getInteractiveMotion(prefersReducedMotion, 0)

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  useEffect(() => {
    if (!mobileOpen) return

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

    const desktopMedia = window.matchMedia('(min-width: 1024px)')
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
      className="sticky top-0 z-50 border-b border-edge-subtle bg-canvas/80 backdrop-blur-md"
    >
      <nav
        aria-label="Primary navigation"
        className="container-shell flex h-16 items-center justify-between gap-4"
      >
        <a
          href="#hero"
          onClick={handleLinkClick}
          className="inline-flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-ink-primary transition-colors duration-200 hover:text-accent-blue-bright sm:text-base"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-linear-to-br from-accent-blue to-accent-violet"
          />
          <span>[Portfolio]</span>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="group relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-ink-secondary transition-colors duration-200 hover:bg-surface-muted/50 hover:text-ink-primary"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-linear-to-r from-accent-blue-bright to-accent-violet-bright transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile / tablet toggle */}
        <m.button
          ref={toggleButtonRef}
          type="button"
          {...toggleMotion}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-edge-default bg-surface text-ink-primary transition-colors duration-200 hover:border-edge-strong hover:bg-surface-elevated lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </m.button>
      </nav>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={drawerTransition}
            className="absolute inset-x-0 top-full border-b border-edge-subtle bg-canvas-subtle/95 shadow-elevated backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="container-shell flex flex-col gap-1 py-4">
                {NAV_ITEMS.map((item, index) => (
                  <m.li
                    key={item.id}
                    initial={
                      prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -6 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: MOTION_DURATION.fast,
                      ease: MOTION_EASE,
                      delay: prefersReducedMotion ? 0 : index * 0.025,
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={handleLinkClick}
                      className="block rounded-md px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors duration-200 hover:bg-surface-muted/70 hover:text-ink-primary"
                    >
                      {item.label}
                    </a>
                  </m.li>
                ))}
              </ul>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
