import { useId } from 'react'
import { useReducedMotion } from 'motion/react'

const NEURAL_NODES = [
  { id: 'n1', x: 200, y: 66, r: 3.5, primary: true, pulse: 'delay' },
  { id: 'n2', x: 294, y: 106, r: 3, primary: false, pulse: 'none' },
  { id: 'n3', x: 334, y: 200, r: 3.5, primary: true, pulse: 'base' },
  { id: 'n4', x: 294, y: 294, r: 3, primary: false, pulse: 'none' },
  { id: 'n5', x: 200, y: 334, r: 3.5, primary: true, pulse: 'delay' },
  { id: 'n6', x: 106, y: 294, r: 3, primary: false, pulse: 'none' },
  { id: 'n7', x: 66, y: 200, r: 3.5, primary: true, pulse: 'base' },
  { id: 'n8', x: 106, y: 106, r: 3, primary: false, pulse: 'none' },
  { id: 'm1', x: 256, y: 138, r: 2.5, primary: false, pulse: 'base' },
  { id: 'm2', x: 266, y: 244, r: 2.5, primary: false, pulse: 'delay' },
  { id: 'm3', x: 144, y: 262, r: 2.5, primary: false, pulse: 'base' },
  { id: 'm4', x: 134, y: 156, r: 2.5, primary: false, pulse: 'delay' },
]

const NODE_BY_ID = Object.fromEntries(NEURAL_NODES.map((node) => [node.id, node]))

const NEURAL_EDGES = [
  ['n1', 'n2'],
  ['n2', 'n3'],
  ['n3', 'n4'],
  ['n4', 'n5'],
  ['n5', 'n6'],
  ['n6', 'n7'],
  ['n7', 'n8'],
  ['n8', 'n1'],
  ['n1', 'm1'],
  ['n2', 'm1'],
  ['n3', 'm2'],
  ['n4', 'm2'],
  ['n5', 'm3'],
  ['n6', 'm3'],
  ['n7', 'm4'],
  ['n8', 'm4'],
  ['m1', 'm2'],
  ['m2', 'm3'],
  ['m3', 'm4'],
  ['m4', 'm1'],
  ['m1', 'core'],
  ['m2', 'core'],
  ['m3', 'core'],
  ['m4', 'core'],
]

const OUTER_TICKS = Array.from({ length: 24 }, (_, index) => {
  const angle = (index * 15 * Math.PI) / 180
  const isCardinal = index % 6 === 0
  const innerR = isCardinal ? 156 : 164
  const outerR = 172
  return {
    index,
    isCardinal,
    x1: (200 + Math.cos(angle) * innerR).toFixed(2),
    y1: (200 + Math.sin(angle) * innerR).toFixed(2),
    x2: (200 + Math.cos(angle) * outerR).toFixed(2),
    y2: (200 + Math.sin(angle) * outerR).toFixed(2),
  }
})

/**
 * Original lightweight SVG + CSS neural-intelligence visual combining radar
 * geometry, lattice connections, and an abstract robotic core iris.
 * Uses GPU-composited transforms/opacity and respects prefers-reduced-motion.
 */
export default function IntelligenceCoreVisual() {
  const prefersReducedMotion = useReducedMotion()
  const rawId = useId()
  const uid = rawId.replace(/:/g, '')

  const glowId = `${uid}-glow`
  const coreIrisId = `${uid}-iris`
  const sweepId = `${uid}-sweep`
  const clipId = `${uid}-aperture`
  const gridPatternId = `${uid}-grid`

  const animate = !prefersReducedMotion

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[440px]"
    >
      {/* Focused atmospheric illumination reserved for the Intelligence Core */}
      <div
        className="pointer-events-none absolute inset-[10%] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 46% 44%, var(--core-glow-emerald) 0%, var(--core-glow-teal) 36%, transparent 72%)',
        }}
      />

      <div className="relative flex h-full w-full items-center justify-center rounded-xl border border-edge-default bg-surface/65 p-3 shadow-surface backdrop-blur-sm sm:p-4">
        {/* Corner registration brackets */}
        <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-accent-emerald-bright/50" />
        <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-accent-teal-bright/45" />
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-accent-teal-bright/45" />
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-accent-emerald-bright/50" />

        <svg
          viewBox="0 0 400 400"
          role="presentation"
          className="h-full w-full"
        >
          <defs>
            <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor="var(--core-glow-emerald)"
                stopOpacity="1"
              />
              <stop
                offset="52%"
                stopColor="var(--core-glow-teal)"
                stopOpacity="0.45"
              />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>

            <radialGradient id={coreIrisId} cx="46%" cy="42%" r="54%">
              <stop
                offset="0%"
                stopColor="var(--accent-teal-bright)"
                stopOpacity="0.95"
              />
              <stop
                offset="48%"
                stopColor="var(--accent-emerald-bright)"
                stopOpacity="0.55"
              />
              <stop
                offset="100%"
                stopColor="var(--core-surface)"
                stopOpacity="0.95"
              />
            </radialGradient>

            <linearGradient id={sweepId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop
                offset="0%"
                stopColor="var(--accent-emerald-bright)"
                stopOpacity="0"
              />
              <stop
                offset="100%"
                stopColor="var(--accent-emerald-bright)"
                stopOpacity="0.22"
              />
            </linearGradient>

            <pattern
              id={gridPatternId}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="var(--core-grid)"
                strokeWidth="0.75"
              />
            </pattern>

            <clipPath id={clipId}>
              <circle cx="200" cy="200" r="158" />
            </clipPath>
          </defs>

          {/* Subtle circular technical grid backdrop */}
          <g clipPath={`url(#${clipId})`}>
            <rect
              x="40"
              y="40"
              width="320"
              height="320"
              fill={`url(#${gridPatternId})`}
            />
            <circle cx="200" cy="200" r="150" fill={`url(#${glowId})`} />

            {/* Crosshair axes */}
            <line
              x1="40"
              y1="200"
              x2="360"
              y2="200"
              stroke="var(--core-ring-subtle)"
              strokeWidth="0.75"
            />
            <line
              x1="200"
              y1="40"
              x2="200"
              y2="360"
              stroke="var(--core-ring-subtle)"
              strokeWidth="0.75"
            />

            {/* Restrained radar sweep cone */}
            <g className={animate ? 'intel-radar-sweep' : undefined}>
              <path
                d="M 200 200 L 200 44 A 156 156 0 0 1 320 100 Z"
                fill={`url(#${sweepId})`}
              />
              <line
                x1="200"
                y1="200"
                x2="200"
                y2="44"
                stroke="var(--accent-emerald-bright)"
                strokeOpacity="0.48"
                strokeWidth="1"
              />
            </g>
          </g>

          {/* Outer scale ticks */}
          <g>
            {OUTER_TICKS.map((tick) => (
              <line
                key={tick.index}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={
                  tick.isCardinal
                    ? 'var(--core-ring)'
                    : 'var(--core-ring-subtle)'
                }
                strokeWidth={tick.isCardinal ? 1.5 : 1}
              />
            ))}
          </g>

          {/* Concentric radar rings */}
          <circle
            cx="200"
            cy="200"
            r="156"
            fill="none"
            stroke="var(--core-ring)"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="122"
            fill="none"
            stroke="var(--core-ring-subtle)"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <circle
            cx="200"
            cy="200"
            r="86"
            fill="none"
            stroke="var(--core-ring)"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="52"
            fill="none"
            stroke="var(--core-ring-subtle)"
            strokeWidth="1"
          />

          {/* Neural network connections */}
          <g>
            {NEURAL_EDGES.map(([fromId, toId], index) => {
              const from = NODE_BY_ID[fromId]
              const to =
                toId === 'core' ? { x: 200, y: 200 } : NODE_BY_ID[toId]
              return (
                <line
                  key={index}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="var(--core-edge)"
                  strokeWidth={toId === 'core' ? 1.1 : 0.9}
                />
              )
            })}
          </g>

          {/* Neural lattice nodes */}
          <g>
            {NEURAL_NODES.map((node) => {
              const pulseClass =
                !animate || node.pulse === 'none'
                  ? undefined
                  : node.pulse === 'delay'
                    ? 'intel-node-pulse-delay'
                    : 'intel-node-pulse'
              return (
                <g key={node.id} className={pulseClass}>
                  {node.primary && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.r + 4.5}
                      fill="none"
                      stroke="var(--core-ring)"
                      strokeWidth="0.9"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.r}
                    fill={
                      node.primary
                        ? 'var(--core-node)'
                        : 'var(--core-node-secondary)'
                    }
                  />
                </g>
              )
            })}
          </g>

          {/* Slow counter-rotating segmented aperture ring */}
          <g className={animate ? 'intel-core-spin-slow' : undefined}>
            <circle
              cx="200"
              cy="200"
              r="68"
              fill="none"
              stroke="var(--accent-teal-bright)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="24 14 8 14"
            />
          </g>

          {/* Abstract robotic intelligence core chassis (chamfered octagon) */}
          <polygon
            points="182,156 218,156 244,182 244,218 218,244 182,244 156,218 156,182"
            fill="var(--core-surface)"
            stroke="var(--core-ring)"
            strokeWidth="1.25"
          />

          {/* Inner hexagonal shield iris */}
          <polygon
            points="200,168 228,184 228,216 200,232 172,216 172,184"
            fill="none"
            stroke="var(--accent-emerald-bright)"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />

          {/* Subtle horizontal visor lines inside the core */}
          <line
            x1="176"
            y1="200"
            x2="188"
            y2="200"
            stroke="var(--accent-teal-bright)"
            strokeOpacity="0.7"
            strokeWidth="1.25"
          />
          <line
            x1="212"
            y1="200"
            x2="224"
            y2="200"
            stroke="var(--accent-teal-bright)"
            strokeOpacity="0.7"
            strokeWidth="1.25"
          />

          {/* Focused core lens */}
          <circle
            cx="200"
            cy="200"
            r="16"
            fill={`url(#${coreIrisId})`}
            stroke="var(--accent-teal-bright)"
            strokeOpacity="0.8"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="4.5"
            fill="var(--ink-primary)"
            fillOpacity="0.92"
            className={animate ? 'intel-node-pulse' : undefined}
          />
        </svg>
      </div>
    </div>
  )
}