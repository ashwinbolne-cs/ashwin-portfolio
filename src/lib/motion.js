/**
 * Shared Motion configuration, timing constants, and reusable animation variants.
 * Uses GPU-composited properties (opacity and transform) to prevent layout shifts.
 */

export const MOTION_EASE = [0.22, 1, 0.36, 1]

export const MOTION_DURATION = {
  fast: 0.18,
  base: 0.45,
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
}

export const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.base,
      ease: MOTION_EASE,
    },
  },
}

export const fadeOnlyVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: MOTION_DURATION.fast,
      ease: MOTION_EASE,
    },
  },
}

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
}

export function getInteractiveMotion(prefersReducedMotion, lift = -2) {
  if (prefersReducedMotion) {
    return {}
  }

  return {
    whileHover: {
      y: lift,
      transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
    },
    whileTap: {
      scale: 0.99,
      transition: { duration: 0.1, ease: MOTION_EASE },
    },
  }
}
