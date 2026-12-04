import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../../data/sections'

/**
 * Responsive sticky navigation bar with desktop section links and a
 * collapsible mobile/tablet navigation drawer.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-edge-subtle bg-canvas/80 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="container-shell flex h-16 items-center justify-between gap-4"
      >
        <a
          href="#hero"
          onClick={handleLinkClick}
          className="inline-flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-ink-primary transition-colors hover:text-accent-blue-bright sm:text-base"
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
                className="rounded-md px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted/60 hover:text-ink-primary"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile / tablet toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-edge-default bg-surface text-ink-primary transition-colors hover:border-edge-strong hover:bg-surface-elevated lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile / tablet menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-edge-subtle bg-canvas-subtle/95 backdrop-blur-md lg:hidden"
        >
          <ul className="container-shell flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-muted/70 hover:text-ink-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
