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
        <Reveal className="space-y-4 lg:col-span-7">
          {ABOUT_PLACEHOLDER.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="max-w-[65ch] text-left text-[0.9375rem] leading-[1.72] text-ink-secondary md:text-[1rem]"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <StaggerGroup className="grid items-stretch gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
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
                  className="surface-card group flex h-full items-start gap-3.5 p-4 transition-[border-color,box-shadow] duration-200 ease-out hover:border-edge-accent hover:shadow-glow-blue"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-edge-default bg-surface-elevated text-accent-blue-bright transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:border-edge-accent group-hover:shadow-glow-blue motion-safe:group-hover:scale-105">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-[0.6875rem] font-medium tracking-[0.06em] text-ink-muted uppercase">
                      {detail.label}
                    </p>
                    <p className="text-[0.9375rem] leading-snug font-medium text-ink-primary">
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
        <div className="mt-10 border-t border-edge-subtle pt-8">
          <Reveal>
            <h3 className="mb-5 font-mono text-xs font-medium tracking-[0.08em] text-accent-emerald-bright uppercase">
              Areas of Interest
            </h3>
          </Reveal>

          <StaggerGroup className="grid items-stretch gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {interests.map((interest) => {
              const Icon = INTEREST_ICONS[interest.id] ?? ShieldCheck
              return (
                <StaggerItem key={interest.id} className="h-full">
                  <div className="flex h-full flex-col border-l border-edge-accent/50 pl-4">
                    <div className="mb-1.5 flex items-center gap-2">
                      <Icon
                        className="h-4 w-4 shrink-0 text-accent-teal-bright"
                        aria-hidden="true"
                      />
                      <h4 className="text-left text-[0.9375rem] leading-snug font-semibold text-ink-primary">
                        {interest.title}
                      </h4>
                    </div>

                    <p className="text-left text-[0.8125rem] leading-[1.6] text-ink-secondary">
                      {interest.summary}
                    </p>

                    {Array.isArray(interest.tags) &&
                      interest.tags.length > 0 && (
                        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2.5">
                          {interest.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded border border-edge-subtle bg-canvas-subtle px-2 py-0.5 font-mono text-[11px] leading-tight text-ink-muted"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </div>
      )}
    </Section>
  )
}
