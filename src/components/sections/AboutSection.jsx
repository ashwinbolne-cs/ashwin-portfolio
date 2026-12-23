import {
  Bug,
  Cpu,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Terminal,
  Trophy,
} from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { ABOUT_PLACEHOLDER } from '../../data/sections'
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion'
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

const DETAIL_ICONS = {
  Achievement: Trophy,
  Education: GraduationCap,
  Location: MapPin,
}

const INTEREST_ICONS = {
  appsec: ShieldCheck,
  'vulnerability-research': Bug,
  'offensive-security': Terminal,
  'ai-security': Cpu,
}

/**
 * About section presenting personal overview, background metadata cards,
 * and a compact Areas of Interest subsection.
 */
export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion()
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }

  const interests = ABOUT_PLACEHOLDER.interests ?? []

  return (
    <Section
      id="about"
      eyebrow="01 / About"
      title="About"
      className="pt-14 md:pt-19 lg:pt-25"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        <Reveal className="relative pl-5 lg:col-span-7 md:pl-6">
          <span
            aria-hidden="true"
            className="holo-timeline-rail pointer-events-none absolute top-1 bottom-1 left-0 w-[2px] rounded-full"
          />
          <div className="space-y-4">
            {ABOUT_PLACEHOLDER.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`max-w-[65ch] text-left leading-[1.75] ${
                  index === 0
                    ? 'text-[1rem] font-normal text-ink-primary/90 md:text-[1.0625rem]'
                    : 'text-[0.9375rem] text-ink-secondary md:text-[1rem]'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <StaggerGroup className="grid items-stretch gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {ABOUT_PLACEHOLDER.details.map((detail, index) => {
            const Icon = DETAIL_ICONS[detail.label] ?? Trophy
            const isLast = index === ABOUT_PLACEHOLDER.details.length - 1
            return (
              <StaggerItem
                key={detail.label}
                className={`h-full ${isLast ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <m.div
                  whileHover={cardHover}
                  className="holo-panel group flex h-full items-start gap-4 p-4.5"
                >
                  <span aria-hidden="true" className="holo-scan-overlay" />
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-edge-accent/60 bg-accent-emerald-soft text-accent-emerald-bright transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:shadow-glow-blue motion-safe:group-hover:scale-105">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div className="relative min-w-0 flex-1 space-y-1">
                    <p className="font-mono text-[0.6875rem] font-medium tracking-[0.08em] text-accent-teal-bright uppercase">
                      {detail.label}
                    </p>
                    <p className="text-[0.9375rem] leading-snug font-semibold text-ink-primary">
                      {detail.value}
                    </p>
                    {detail.institution && (
                      <p className="text-xs leading-snug text-ink-secondary">
                        {detail.institution}
                      </p>
                    )}
                    {detail.duration && (
                      <p className="font-mono text-[11px] text-ink-muted">
                        {detail.duration}
                      </p>
                    )}
                  </div>
                </m.div>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
      </div>

      {interests.length > 0 && (
        <div className="mt-12 border-t border-edge-subtle pt-9">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <h3 className="shrink-0 font-mono text-xs font-medium tracking-[0.1em] text-accent-emerald-bright uppercase">
                Areas of Interest
              </h3>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-edge-accent/45 to-transparent"
              />
            </div>
          </Reveal>

          <StaggerGroup className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {interests.map((interest, idx) => {
              const Icon = INTEREST_ICONS[interest.id] ?? ShieldCheck
              const isAi = interest.id === 'ai-security'
              return (
                <StaggerItem key={interest.id} className="h-full">
                  <m.div
                    whileHover={cardHover}
                    className={`holo-panel group flex h-full flex-col p-4.5 ${
                      isAi ? 'holo-panel-accent' : ''
                    }`}
                  >
                    <span aria-hidden="true" className="holo-scan-overlay" />
                    <div className="relative mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                          isAi
                            ? 'border-cyan-400/35 bg-cyan-400/10 text-cyan-300'
                            : 'border-edge-violet bg-accent-teal-soft text-accent-teal-bright'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10.5px] text-ink-muted/80">
                        0{idx + 1}
                      </span>
                    </div>

                    <h4 className="relative mb-1.5 text-left text-[0.9375rem] leading-snug font-semibold text-ink-primary transition-colors duration-200 group-hover:text-accent-emerald-bright">
                      {interest.title}
                    </h4>

                    <p className="relative text-left text-[0.8125rem] leading-[1.6] text-ink-secondary">
                      {interest.summary}
                    </p>

                    {Array.isArray(interest.tags) &&
                      interest.tags.length > 0 && (
                        <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-3.5">
                          {interest.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded border border-edge-subtle bg-canvas-subtle/90 px-2 py-0.5 font-mono text-[10.5px] leading-tight text-ink-muted transition-colors duration-150 group-hover:border-edge-accent/35 group-hover:text-ink-secondary"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                  </m.div>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </div>
      )}
    </Section>
  )
}
