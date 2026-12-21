import { Moon, Sun } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { getInteractiveMotion } from '../../lib/motion'

/**
 * Accessible dark/light theme toggle control styled to sit neutrally in the header.
 */
export default function ThemeToggle({ theme, onToggle, className = '' }) {
  const prefersReducedMotion = useReducedMotion()
  const buttonMotion = getInteractiveMotion(prefersReducedMotion, 0)
  const isLight = theme === 'light'

  return (
    <m.button
      type="button"
      {...buttonMotion}
      onClick={onToggle}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      aria-pressed={isLight}
      title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-edge-default bg-surface text-ink-secondary transition-colors duration-200 hover:border-edge-strong hover:bg-surface-elevated hover:text-ink-primary ${className}`}
    >
      {isLight ? (
        <Moon className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4" aria-hidden="true" />
      )}
    </m.button>
  )
}