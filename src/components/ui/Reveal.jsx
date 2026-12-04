import { m, useReducedMotion } from 'motion/react'
import {
  MOTION_DURATION,
  MOTION_EASE,
  VIEWPORT_ONCE,
  fadeUpVariants,
  staggerContainerVariants,
} from '../../lib/motion'

/**
 * Reusable reveal container that animates on mount (immediate) or on scroll,
 * automatically respecting prefers-reduced-motion.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  const transition = {
    duration: MOTION_DURATION.base,
    ease: MOTION_EASE,
    delay,
  }

  if (immediate) {
    return (
      <m.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
        className={className}
      >
        {children}
      </m.div>
    )
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={transition}
      className={className}
    >
      {children}
    </m.div>
  )
}

/**
 * Coordinates staggered entrance timing for child StaggerItem elements.
 */
export function StaggerGroup({
  children,
  className = '',
  immediate = false,
}) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  if (immediate) {
    return (
      <m.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </m.div>
    )
  }

  return (
    <m.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </m.div>
  )
}

/**
 * Individual staggered item paired with StaggerGroup.
 */
export function StaggerItem({ children, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <m.div variants={fadeUpVariants} className={className}>
      {children}
    </m.div>
  )
}
