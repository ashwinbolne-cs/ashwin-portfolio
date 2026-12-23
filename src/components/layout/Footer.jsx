import { ArrowUp, ExternalLink } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { FOOTER } from '../../data/footer'

function SocialIcon({ id }) {
  if (id === 'github') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    )
  }

  if (id === 'linkedin') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10.22H5.67V18h2.67v-7.78ZM7 6.08a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1Zm11.33 7.55c0-2.46-1.31-3.6-3.06-3.6-1.41 0-2.04.78-2.39 1.32v-1.13h-2.66c.03.75 0 7.78 0 7.78h2.66v-4.35c0-.23.02-.47.09-.63.18-.47.61-.95 1.32-.95.93 0 1.31.72 1.31 1.77V18H18.33v-4.37Z" />
      </svg>
    )
  }

  if (id === 'x') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    )
  }

  return null
}

/**
 * Theme-aware three-part footer displaying brand identity and dynamic copyright,
 * section navigation and configured social links, and a smooth Back to Top control.
 */
export default function Footer({ currentRoute, onNavigate }) {
  const prefersReducedMotion = useReducedMotion()
  const navigationLinks = FOOTER.navigationLinks ?? []
  const socialLinks = (FOOTER.socialLinks ?? []).filter(
    (item) => typeof item.url === 'string' && item.url.trim().length > 0,
  )
  const isOnInsightsRoute =
    currentRoute?.name === 'insights' || currentRoute?.name === 'article'

  const handleNavClick = (event, item) => {
    const isModifiedClick =
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey

    if (!onNavigate || isModifiedClick) return

    if (item.href.startsWith('/')) {
      event.preventDefault()
      onNavigate(item.href)
      return
    }

    if (isOnInsightsRoute && item.href.startsWith('#')) {
      event.preventDefault()
      onNavigate('/', { hash: item.href.slice(1) })
    }
  }

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="relative mt-auto border-t border-edge-accent/20 bg-canvas-subtle/85 backdrop-blur-md">
      <span
        aria-hidden="true"
        className="holo-top-hairline pointer-events-none absolute inset-x-0 top-0 h-px opacity-80"
      />
      <div className="container-shell grid gap-8 py-9 md:grid-cols-12 md:items-center md:gap-6">
        {/* Left: Brand & dynamic copyright */}
        <div className="space-y-1.5 md:col-span-4">
          <p className="inline-flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-ink-primary">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent-emerald-bright shadow-[0_0_8px_rgba(52,211,153,0.7)]"
            />
            <span>{FOOTER.brand}</span>
          </p>
          <p className="font-mono text-[11px] leading-relaxed text-ink-muted">
            {FOOTER.copyright}
          </p>
        </div>

        {/* Center: Section navigation & configured social links */}
        <div className="flex flex-col gap-3 md:col-span-6 md:items-center md:text-center">
          {navigationLinks.length > 0 && (
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center"
            >
              {navigationLinks.map((item) => {
                const href =
                  isOnInsightsRoute && item.href.startsWith('#')
                    ? `/${item.href}`
                    : item.href
                return (
                  <a
                    key={item.id}
                    href={href}
                    onClick={(event) => handleNavClick(event, item)}
                    className="text-xs font-medium text-ink-secondary transition-colors duration-200 hover:text-accent-emerald-bright focus-visible:text-accent-emerald-bright"
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>
          )}

          {socialLinks.length > 0 && (
            <ul
              aria-label="Social links"
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 md:justify-center"
            >
              {socialLinks.map((item, index) => {
                const url = item.url.trim()
                const key = item.id || item.label || index

                return (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.label} (opens in a new tab)`}
                      className="group inline-flex items-center gap-1.5 rounded-md border border-edge-subtle bg-surface/60 px-2.5 py-1 text-xs text-ink-secondary transition-[border-color,background-color,color,transform] duration-200 hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-accent-emerald-bright focus-visible:text-accent-emerald-bright motion-safe:hover:-translate-y-px"
                    >
                      <SocialIcon id={item.id} />
                      <span>{item.label}</span>
                      <ExternalLink
                        className="h-3 w-3 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Right: Back to Top */}
        <div className="md:col-span-2 md:flex md:justify-end">
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="group inline-flex w-fit items-center gap-1.5 rounded-md border border-edge-default bg-surface px-3.5 py-2 text-xs font-medium whitespace-nowrap text-ink-secondary transition-[border-color,background-color,color,box-shadow,transform] duration-200 ease-out hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-accent-emerald-bright hover:shadow-glow-blue active:text-accent-emerald-bright motion-safe:hover:-translate-y-0.5"
          >
            <span>{FOOTER.backToTopLabel}</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
