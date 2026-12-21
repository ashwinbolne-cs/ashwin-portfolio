/**
 * Six clockwise cybersecurity action sequences positioned at exact clock hours
 * around the persistent 3D robot character:
 * 12 o'clock → Ethical Hacking
 *  2 o'clock → Application Security
 *  4 o'clock → Bug Hunting
 *  6 o'clock → AI Security
 *  8 o'clock → Defensive Security
 * 10 o'clock → Security Research
 *
 * These control the 3D robot's animation choreography and synchronized
 * holographic environment (not page navigation links).
 */
export const ROBOT_ACTIONS = [
  {
    id: 'ethical-hacking',
    label: 'Ethical Hacking',
    shortLabel: 'Hacking',
    caption: 'Authorized testing to uncover and validate real-world attack paths.',
    clockHour: 12,
    angleDeg: -90,
    accent: 'teal',
    clip: 'Idle',
    lookOffset: { x: 0, y: 0.08, z: 0.9 },
  },
  {
    id: 'appsec',
    label: 'Application Security',
    shortLabel: 'AppSec',
    caption: 'Auditing web apps, APIs, auth flows, and business logic for flaws.',
    clockHour: 2,
    angleDeg: -30,
    accent: 'emerald',
    clip: 'Standing',
    lookOffset: { x: 0.25, y: 0.06, z: 0.85 },
  },
  {
    id: 'bug-hunting',
    label: 'Bug Hunting',
    shortLabel: 'Bug Hunt',
    caption: 'Reconnaissance, anomaly analysis, and responsible vulnerability research.',
    clockHour: 4,
    angleDeg: 30,
    accent: 'teal',
    clip: 'Idle',
    lookOffset: { x: 0.3, y: -0.05, z: 0.85 },
  },
  {
    id: 'ai-security',
    label: 'AI Security',
    shortLabel: 'AI Sec',
    caption: 'Evaluating prompt injection, RAG leaks, and agent tool risks.',
    clockHour: 6,
    angleDeg: 90,
    accent: 'emerald',
    clip: 'Standing',
    lookOffset: { x: 0, y: 0.04, z: 0.9 },
  },
  {
    id: 'defensive',
    label: 'Defensive Security',
    shortLabel: 'Defense',
    caption: 'Hardening architectures and strengthening detection and resilience.',
    clockHour: 8,
    angleDeg: 150,
    accent: 'emerald',
    clip: 'Standing',
    lookOffset: { x: -0.22, y: 0.04, z: 0.9 },
  },
  {
    id: 'research',
    label: 'Security Research',
    shortLabel: 'Research',
    caption: 'Studying root causes, advisories, and emerging threat surfaces.',
    clockHour: 10,
    angleDeg: -150,
    accent: 'teal',
    clip: 'Wave',
    lookOffset: { x: -0.25, y: 0.1, z: 0.85 },
  },
]

export const AUTOPLAY_INTERVAL_MS = 5600