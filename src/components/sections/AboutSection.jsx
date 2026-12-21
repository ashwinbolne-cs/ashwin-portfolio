import { Compass, MapPin, User } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { ABOUT_PLACEHOLDER } from '../../data/sections'
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion'
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

const DETAIL_ICONS = [MapPin, Compass, User]

/**
 * About section presenting personal overview alongside structured background
 * metadata cards.
 */
export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion()
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }

  return (
    <Section id="about" eyebrow="01 / About" title="About">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <Reveal className="space-y-3 lg:col-span-7">
          {ABOUT_PLACEHOLDER.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-justify-clean text-[0.9375rem] leading-[1.65] text-ink-secondary"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <StaggerGroup className="grid gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {ABOUT_PLACEHOLDER.details.map((detail, index) => {
            const Icon = DETAIL_ICONS[index % DETAIL_ICONS.length]
            return (
              <StaggerItem key={detail.label}>
                <m.div
                  whileHover={cardHover}
                  className="surface-card group flex h-full items-center gap-3 px-4 py-3 transition-[border-color,box-shadow] duration-200 ease-out hover:border-edge-accent hover:shadow-glow-blue"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-edge-default bg-surface-elevated text-accent-blue-bright transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:border-edge-accent group-hover:shadow-glow-blue motion-safe:group-hover:scale-105">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-medium text-ink-muted">
                      {detail.label}
                    </p>
                    <p className="text-sm leading-snug font-medium text-ink-primary">
                      {detail.value}
                    </p>
                  </div>
                </m.div>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
      </div>
    </Section>
  )
}
