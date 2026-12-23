import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ROBOT_ACTIONS } from '../../data/cyberDomains'

const SWEEP_PERIOD_MS = 12500
const OUTER_RADIUS = 176
const OUTER_CIRCUMFERENCE = 2 * Math.PI * OUTER_RADIUS
const ICON_RADIUS = 115
const ICON_SIZE = 38
const ICON_HALF = ICON_SIZE / 2

/**
 * Exact polar coordinates placing six minimal frameless labels at
 * 12, 2, 4, 6, 8, and 10 o'clock around the radar circumference.
 */
function getClockPosition(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180
  const rx = 44
  const ry = 44
  return {
    left: `${50 + Math.cos(rad) * rx}%`,
    top: `${50 + Math.sin(rad) * ry}%`,
  }
}

/**
 * Returns the shortest circular angular distance (0..180 deg) between two
 * angles expressed in the same SVG polar coordinate system.
 */
function angularDistanceDeg(a, b) {
  const diff = (((a - b) % 360) + 540) % 360 - 180
  return Math.abs(diff)
}

/**
 * Six minimal, consistent emerald line-art SVG illustrations (24x24 viewBox).
 */
function DomainGlyph({ id }) {
  switch (id) {
    case 'ethical-hacking':
      // Terminal window with code cursor
      return (
        <>
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
          <line x1="3" y1="8.5" x2="21" y2="8.5" />
          <polyline points="7.5,12 10.5,14 7.5,16" />
          <line x1="12.5" y1="16" x2="16.5" y2="16" />
        </>
      )
    case 'research':
      // Magnifying glass inspecting a vulnerability node
      return (
        <>
          <circle cx="10.5" cy="10.5" r="6" />
          <line x1="15" y1="15" x2="20" y2="20" />
          <line x1="10.5" y1="7.8" x2="10.5" y2="11" />
          <circle cx="10.5" cy="13.2" r="0.6" fill="currentColor" stroke="none" />
        </>
      )
    case 'appsec':
      // Shield with code brackets
      return (
        <>
          <path d="M12 2.8 19.5 6v5.7c0 4.6-3.2 8.3-7.5 9.6-4.3-1.3-7.5-5-7.5-9.6V6L12 2.8Z" />
          <polyline points="10.2,9.8 8.2,12 10.2,14.2" />
          <polyline points="13.8,9.8 15.8,12 13.8,14.2" />
        </>
      )
    case 'defensive':
      // Protective shield with checkmark
      return (
        <>
          <path d="M12 2.8 19.5 6v5.7c0 4.6-3.2 8.3-7.5 9.6-4.3-1.3-7.5-5-7.5-9.6V6L12 2.8Z" />
          <polyline points="8.6,12.2 11,14.6 15.6,9.8" />
        </>
      )
    case 'bug-hunting':
      // Bug combined with magnifying glass
      return (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <line x1="15.3" y1="15.3" x2="20" y2="20" />
          <ellipse cx="10.5" cy="11.2" rx="2.4" ry="3" />
          <path d="M8.1 10.4 6.5 9.8M12.9 10.4l1.6-.6M8.3 12.6 6.8 13.4M12.7 12.6l1.5.8" />
          <circle cx="10.5" cy="7.6" r="1.1" />
        </>
      )
    case 'ai-security':
      // AI chip with neural network connections
      return (
        <>
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
          <path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />
          <circle cx="10" cy="10" r="1" />
          <circle cx="14" cy="10" r="1" />
          <circle cx="12" cy="14" r="1" />
          <line x1="10.6" y1="10.6" x2="11.6" y2="13.2" />
          <line x1="13.4" y1="10.6" x2="12.4" y2="13.2" />
          <line x1="11" y1="10" x2="13" y2="10" />
        </>
      )
    default:
      return null
  }
}

/**
 * Clean, lightweight emerald cybersecurity radar visual with six custom
 * line-art SVG illustrations synchronized directly to the rotating sweep angle.
 */
export default function CyberHeroEnvironment() {
  const prefersReducedMotion = useReducedMotion()
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [pinnedIndex, setPinnedIndex] = useState(null)
  const [isInView, setIsInView] = useState(true)
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== 'undefined'
      ? document.visibilityState === 'visible'
      : true,
  )

  const rootRef = useRef(null)
  const sweepRef = useRef(null)
  const sweepAngleRef = useRef(0)
  const iconRefs = useRef([])
  const labelDotRefs = useRef([])
  const labelTextRefs = useRef([])
  const hoveredRef = useRef(null)
  const pinnedRef = useRef(null)

  useEffect(() => {
    hoveredRef.current = hoveredIndex
  }, [hoveredIndex])

  useEffect(() => {
    pinnedRef.current = pinnedIndex
  }, [pinnedIndex])

  // Pause scanning when hero scrolls offscreen
  useEffect(() => {
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting))
      },
      { threshold: 0.08 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Pause scanning when browser tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible')
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () =>
      document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  // Single source of truth: one rAF loop updates the sweep beam, rim light,
  // radial spokes, and active sector label from the exact same sweep angle.
  useEffect(() => {
    const applyVisuals = (angleDeg, reduced) => {
      if (sweepRef.current) {
        sweepRef.current.setAttribute(
          'transform',
          `rotate(${angleDeg.toFixed(2)} 200 200)`,
        )
        sweepRef.current.style.opacity = reduced ? '0.45' : '1'
      }

      const activeOverride = hoveredRef.current ?? pinnedRef.current
      // Express the leading beam's angle in the exact same SVG polar coordinate
      // system used by each label's fixed `action.angleDeg` (0° = +X, -90° = 12 o'clock).
      const beamPolarDeg = angleDeg - 90

      let activeSectorIndex = -1
      if (!reduced) {
        let minDistance = Infinity
        ROBOT_ACTIONS.forEach((action, index) => {
          const distance = angularDistanceDeg(beamPolarDeg, action.angleDeg)
          if (distance < minDistance) {
            minDistance = distance
            activeSectorIndex = index
          }
        })
      }

      const highlightedSector =
        activeOverride !== null ? activeOverride : activeSectorIndex

      ROBOT_ACTIONS.forEach((action, index) => {
        const isSectorActive = index === highlightedSector
        const isTeal = action.accent === 'teal'
        const accentColor = isTeal
          ? 'var(--accent-teal-bright)'
          : 'var(--accent-emerald-bright)'

        const iconGroup = iconRefs.current[index]
        if (iconGroup) {
          iconGroup.style.opacity = isSectorActive ? '1' : '0.42'
          iconGroup.style.color = isSectorActive
            ? accentColor
            : 'var(--ink-secondary)'
          iconGroup.style.filter = isSectorActive
            ? `drop-shadow(0 0 6px ${accentColor})`
            : 'none'
        }

        const labelDot = labelDotRefs.current[index]
        if (labelDot) {
          labelDot.style.opacity = isSectorActive ? '1' : '0.62'
          labelDot.style.filter = isSectorActive
            ? `drop-shadow(0 0 4px ${accentColor})`
            : 'none'
        }

        const labelText = labelTextRefs.current[index]
        if (labelText) {
          labelText.style.color = isSectorActive ? accentColor : ''
          labelText.style.textShadow = isSectorActive
            ? `0 0 10px ${accentColor}`
            : 'none'
        }
      })
    }

    if (prefersReducedMotion || !isInView || !isTabVisible) {
      applyVisuals(sweepAngleRef.current, prefersReducedMotion)
      return undefined
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min(64, Math.max(0, now - lastTime))
      lastTime = now
      sweepAngleRef.current =
        (sweepAngleRef.current + (dt / SWEEP_PERIOD_MS) * 360) % 360
      applyVisuals(sweepAngleRef.current, false)
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [hoveredIndex, isInView, isTabVisible, pinnedIndex, prefersReducedMotion])

  const handleSelect = (index) => {
    setPinnedIndex((prev) => (prev === index ? null : index))
  }

  const activeOverride = hoveredIndex ?? pinnedIndex

  return (
    <div
      ref={rootRef}
      className="relative mx-auto w-full max-w-[260px] min-[375px]:max-w-[288px] min-[430px]:max-w-[316px] sm:max-w-[400px] lg:max-w-[440px]"
    >
      <div className="relative aspect-square w-full">
        {/* Restrained emerald/teal atmospheric halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8%] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, var(--core-glow-emerald) 0%, var(--core-glow-teal) 36%, transparent 72%)',
          }}
        />

        {/* Lightweight vector cybersecurity radar + 6 synchronized illustrations */}
        <svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="hero-radar-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop
                offset="0%"
                stopColor="var(--accent-emerald-bright)"
                stopOpacity="0"
              />
              <stop
                offset="100%"
                stopColor="var(--accent-emerald-bright)"
                stopOpacity="0.3"
              />
            </linearGradient>
          </defs>

          {/* Concentric guide rings */}
          <circle
            cx="200"
            cy="200"
            r="176"
            fill="none"
            stroke="var(--core-ring)"
            strokeWidth="1.15"
            strokeOpacity="0.65"
          />
          <circle
            cx="200"
            cy="200"
            r="142"
            fill="none"
            stroke="var(--core-ring-subtle)"
            strokeWidth="0.9"
            strokeDasharray="3 6"
          />
          <circle
            cx="200"
            cy="200"
            r="88"
            fill="none"
            stroke="var(--core-ring)"
            strokeWidth="0.85"
            strokeOpacity="0.32"
          />
          <circle
            cx="200"
            cy="200"
            r="44"
            fill="none"
            stroke="var(--core-ring)"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />

          {/* Subtle crosshair axes */}
          <line
            x1="200"
            y1="24"
            x2="200"
            y2="376"
            stroke="var(--core-ring-subtle)"
            strokeWidth="0.75"
            strokeOpacity="0.7"
          />
          <line
            x1="24"
            y1="200"
            x2="376"
            y2="200"
            stroke="var(--core-ring-subtle)"
            strokeWidth="0.75"
            strokeOpacity="0.7"
          />

          {/* Radar sweep sector + outer circumference neon light locked in the same group */}
          <g ref={sweepRef} transform="rotate(0 200 200)">
            {/* Trailing wedge fading clockwise behind the leading edge at 12 o'clock */}
            <path
              d="M200,200 L76,76 A176,176 0 0,1 200,24 Z"
              fill="url(#hero-radar-grad)"
              opacity="0.38"
            />
            {/* Trailing soft glow arc along outer border behind the beam */}
            <circle
              cx="200"
              cy="200"
              r={OUTER_RADIUS}
              fill="none"
              stroke="var(--accent-teal-bright)"
              strokeWidth="2.8"
              strokeLinecap="round"
              transform="rotate(-90 200 200)"
              strokeDasharray={`112 ${(OUTER_CIRCUMFERENCE - 112).toFixed(2)}`}
              strokeDashoffset="112"
              strokeOpacity="0.4"
              style={{
                filter: 'drop-shadow(0 0 5px var(--accent-emerald-bright))',
              }}
            />
            {/* Crisp leading neon highlight pinned to exact beam tip at 12 o'clock */}
            <circle
              cx="200"
              cy="200"
              r={OUTER_RADIUS}
              fill="none"
              stroke="var(--accent-emerald-bright)"
              strokeWidth="2.1"
              strokeLinecap="round"
              transform="rotate(-90 200 200)"
              strokeDasharray={`20 ${(OUTER_CIRCUMFERENCE - 20).toFixed(2)}`}
              strokeDashoffset="20"
              strokeOpacity="0.95"
              style={{
                filter: 'drop-shadow(0 0 4px var(--accent-emerald-bright))',
              }}
            />
          </g>

          {/* Six stationary emerald line-art SVG illustrations inside the radar */}
          {ROBOT_ACTIONS.map((action, index) => {
            const rad = (action.angleDeg * Math.PI) / 180
            const cx = 200 + Math.cos(rad) * ICON_RADIUS
            const cy = 200 + Math.sin(rad) * ICON_RADIUS
            return (
              <g
                key={`icon-${action.id}`}
                ref={(el) => {
                  iconRefs.current[index] = el
                }}
                transform={`translate(${cx - ICON_HALF} ${cy - ICON_HALF})`}
                style={{
                  opacity: 0.42,
                  color: 'var(--ink-secondary)',
                  filter: 'none',
                  transition:
                    'opacity 300ms ease-out, color 300ms ease-out, filter 300ms ease-out',
                }}
              >
                <svg
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <DomainGlyph id={action.id} />
                </svg>
              </g>
            )
          })}

          {/* Central radar origin node */}
          <circle
            cx="200"
            cy="200"
            r="10"
            fill="var(--accent-emerald-soft)"
            stroke="var(--accent-emerald-bright)"
            strokeWidth="0.9"
            strokeOpacity="0.5"
          />
          <circle
            cx="200"
            cy="200"
            r="3.2"
            fill="var(--accent-emerald-bright)"
            opacity="0.9"
          />
        </svg>

        {/* Six clean, unobstructed clockwise domain labels around the radar on all viewports */}
        <div
          role="group"
          aria-label="Cybersecurity domains"
          className="pointer-events-none absolute inset-0 z-10"
        >
          {ROBOT_ACTIONS.map((action, index) => {
            const isOverride = activeOverride === index
            const isTeal = action.accent === 'teal'
            const pos = getClockPosition(action.angleDeg)

            return (
              <button
                key={action.id}
                type="button"
                onClick={() => handleSelect(index)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                aria-pressed={pinnedIndex === index}
                aria-label={action.label}
                style={{ left: pos.left, top: pos.top }}
                className="group pointer-events-auto absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 py-0.5 whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-1.5"
              >
                <span
                  ref={(el) => {
                    labelDotRefs.current[index] = el
                  }}
                  aria-hidden="true"
                  className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center rounded-full transition-[opacity,filter] duration-300 ease-out sm:h-2.5 sm:w-2.5"
                  style={{ opacity: isOverride ? 1 : 0.62 }}
                >
                  <span
                    className={`absolute inset-0 rounded-full border ${
                      isTeal
                        ? 'border-accent-teal-bright/85'
                        : 'border-accent-emerald-bright/85'
                    }`}
                  />
                  <span
                    className={`h-0.5 w-0.5 rounded-full sm:h-1 sm:w-1 ${
                      isTeal
                        ? 'bg-accent-teal-bright'
                        : 'bg-accent-emerald-bright'
                    }`}
                  />
                </span>

                <span
                  ref={(el) => {
                    labelTextRefs.current[index] = el
                  }}
                  className={`font-mono text-[8.5px] font-medium tracking-[0.04em] uppercase transition-[color,text-shadow] duration-300 ease-out min-[375px]:text-[9.5px] min-[430px]:text-[10px] sm:text-[11px] sm:tracking-[0.09em] ${
                    isOverride
                      ? 'text-ink-primary'
                      : 'text-ink-secondary group-hover:text-ink-primary'
                  }`}
                >
                  {action.shortLabel}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
