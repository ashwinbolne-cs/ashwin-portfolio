import { Code2, Cpu, Radar, Server, ShieldCheck, Terminal } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { SKILLS_PLACEHOLDER } from '../../data/sections'
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

const SKILL_ICONS = {
  'web-appsec': ShieldCheck,
  'recon-enum': Radar,
  pentesting: Terminal,
  programming: Code2,
  'dev-env': Server,
  'ai-llm-security': Cpu,
}

/**
 * Skills section organized into six categorized groups of security concepts,
 * tools, languages, and development platforms.
 */
export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion()
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }

  return (
    <Section
      id="skills"
      eyebrow="02 / Skills"
      title="Skills"
      description="Technical skills, security tools and technologies I use to explore, analyse and assess modern digital systems."
    >
      <StaggerGroup className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS_PLACEHOLDER.map((group, index) => {
          const Icon = SKILL_ICONS[group.id] ?? ShieldCheck
          const isAiSecurity = group.id === 'ai-llm-security'
          const moduleCode = `MOD-0${index + 1}`

          return (
            <StaggerItem key={group.id} className="flex h-full">
              <m.article
                whileHover={cardHover}
                className={`holo-panel group flex h-full w-full flex-col gap-4 p-6 ${
                  isAiSecurity ? 'holo-panel-accent' : ''
                }`}
              >
                <span aria-hidden="true" className="holo-scan-overlay" />

                {isAiSecurity && (
                  <div
                    aria-hidden="true"
                    className="holo-grid-subtle pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_90%_80%_at_90%_0%,#000,transparent_72%)]"
                  />
                )}

                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-[transform,border-color,box-shadow] duration-200 ease-out motion-safe:group-hover:scale-105 ${
                        isAiSecurity
                          ? 'border-cyan-400/40 bg-cyan-400/12 text-cyan-300 shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]'
                          : 'border-edge-accent/65 bg-accent-emerald-soft text-accent-emerald-bright group-hover:shadow-glow-blue'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <h3 className="text-left text-base leading-snug font-semibold text-ink-primary">
                      {group.category}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] tracking-wider ${
                      isAiSecurity ? 'text-cyan-300/90' : 'text-ink-muted'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isAiSecurity
                          ? 'intel-node-pulse bg-cyan-400'
                          : 'bg-accent-emerald-bright/70'
                      }`}
                    />
                    {moduleCode}
                  </span>
                </div>

                <ul className="relative flex flex-wrap gap-2 pt-1">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-md border px-2.5 py-1 text-xs leading-tight font-medium transition-colors duration-200 ${
                        isAiSecurity
                          ? 'border-cyan-400/20 bg-canvas-subtle/85 text-ink-secondary hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-ink-primary'
                          : 'border-edge-subtle bg-canvas-subtle/90 text-ink-secondary hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-ink-primary'
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </m.article>
            </StaggerItem>
          )
        })}
      </StaggerGroup>
    </Section>
  )
}