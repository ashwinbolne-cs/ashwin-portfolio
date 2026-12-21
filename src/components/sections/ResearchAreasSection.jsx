import { Bug, Cpu, ShieldCheck, Terminal } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { RESEARCH_AREAS_PLACEHOLDER } from '../../data/sections'
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

const RESEARCH_ICONS = {
  'appsec-research': ShieldCheck,
  'vulnerability-research': Bug,
  'offensive-security': Terminal,
  'ai-security-research': Cpu,
}

/**
 * Research Areas section presenting four core areas of security exploration.
 */
export default function ResearchAreasSection() {
  const prefersReducedMotion = useReducedMotion()
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }

  return (
    <Section
      id="research"
      eyebrow="02 / Research Areas"
      title="Research Areas"
      description="Exploring security weaknesses, analysing emerging threats, and understanding how modern digital systems can be made more resilient."
    >
      <StaggerGroup className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {RESEARCH_AREAS_PLACEHOLDER.map((area) => {
          const Icon = RESEARCH_ICONS[area.id] ?? ShieldCheck
          return (
            <StaggerItem key={area.id} className="flex">
              <m.article
                whileHover={cardHover}
                className="surface-card group flex w-full flex-col justify-between gap-5 p-6 transition-[border-color,box-shadow] duration-200 ease-out hover:border-edge-accent hover:shadow-glow-blue"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-edge-violet bg-accent-violet-soft text-accent-violet-bright transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:border-edge-accent group-hover:shadow-glow-blue motion-safe:group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[1.0625rem] leading-snug font-semibold text-ink-primary">
                    {area.title}
                  </h3>
                  <p className="text-justify-clean text-[0.875rem] leading-[1.6] text-ink-secondary">
                    {area.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-edge-subtle pt-4">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-pill border border-edge-subtle bg-canvas-subtle px-2.5 py-1 font-mono text-xs leading-tight text-ink-muted transition-colors duration-200 hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-ink-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </m.article>
            </StaggerItem>
          )
        })}
      </StaggerGroup>
    </Section>
  )
}