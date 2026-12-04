import { ArrowUp, ExternalLink } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { FOOTER } from '../../data/footer'
import { getInteractiveMotion } from '../../lib/motion'

/**
 * Minimal dark-themed page footer consuming centralized data from src/data/footer.js.
 */
export default function Footer() {
  const prefersReducedMotion = useReducedMotion()
  const buttonMotion = getInteractiveMotion(prefersReducedMotion, -1)
  const navigationLinks = FOOTER.navigationLinks ?? []
  const socialLinks = FOOTER.socialLinks ?? []

  return (
    <footer className="mt-auto border-t border-edge-subtle bg-canvas-subtle/70">
      <div className="container-shell flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-ink-primary">
            {FOOTER.brand}
          </p>
          <p className="text-xs text-ink-muted">{FOOTER.copyright}</p>
        </div>

        <div className="flex flex-col gap-3">
          {navigationLinks.length > 0 && (
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {navigationLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="text-xs text-ink-secondary transition-colors duration-200 hover:text-ink-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {socialLinks.length > 0 && (
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {socialLinks.map((item, index) => {
                const url = typeof item.url === 'string' ? item.url.trim() : ''
                const key = item.id || item.label || index

                if (url) {
                  return (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-ink-secondary transition-colors duration-200 hover:text-accent-blue-bright"
                      >
                        <span>{item.label}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  )
                }

                return (
                  <li key={key} className="text-xs text-ink-muted">
                    {item.placeholder || item.label}
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <m.a
          href="#hero"
          {...buttonMotion}
          className="group inline-flex w-fit items-center gap-1.5 rounded-md border border-edge-default bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-edge-strong hover:text-ink-primary"
        >
          <span>{FOOTER.backToTopLabel}</span>
          <ArrowUp
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </m.a>
      </div>
    </footer>
  )
}
