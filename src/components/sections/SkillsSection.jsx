import { Code2, Radar, Server, ShieldCheck, Terminal } from 'lucide-react'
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
}

/**
 * Skills section organized into five categorized groups of security tools,
 * languages, and development platforms.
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
      eyebrow="03 / Skills"
      title="Skills"
      description="Technical skills, security tools and technologies I use to explore, analyse and assess modern digital systems."
    >
      <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS_PLACEHOLDER.map((group) => {
          const Icon = SKILL_ICONS[group.id] ?? ShieldCheck
          return (
            <StaggerItem key={group.id} className="flex">
              <m.article
                whileHover={cardHover}
                className="surface-card group w-full space-y-4 p-6 transition-[border-color,box-shadow] duration-200 ease-out hover:border-edge-accent hover:shadow-glow-blue"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-edge-accent bg-accent-blue-soft text-accent-blue-bright transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:border-edge-accent group-hover:shadow-glow-blue motion-safe:group-hover:scale-105">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base leading-snug font-semibold text-ink-primary">
                    {group.category}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-edge-subtle bg-canvas-subtle px-2.5 py-1 text-xs leading-tight font-medium text-ink-secondary transition-colors duration-200 hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-ink-primary"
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