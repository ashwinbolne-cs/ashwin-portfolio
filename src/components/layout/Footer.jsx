import { ArrowUp } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { NAV_ITEMS } from '../../data/sections'
import { getInteractiveMotion } from '../../lib/motion'

/**
 * Minimal dark-themed page footer with quick navigation and back-to-top link.
 */
export default function Footer() {
  const prefersReducedMotion = useReducedMotion()
  const buttonMotion = getInteractiveMotion(prefersReducedMotion, -1)

  return (
    <footer className="mt-auto border-t border-edge-subtle bg-canvas-subtle/70">
      <div className="container-shell flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-ink-primary">
            [Your Name / Brand Placeholder]
          </p>
          <p className="text-xs text-ink-muted">
            [Footer Notice / Copyright Placeholder]
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs text-ink-secondary transition-colors duration-200 hover:text-ink-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <motion.a
          href="#hero"
          {...buttonMotion}
          className="group inline-flex w-fit items-center gap-1.5 rounded-md border border-edge-default bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-edge-strong hover:text-ink-primary"
        >
          <span>Back to top</span>
          <ArrowUp
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.a>
      </div>
    </footer>
  )
}
