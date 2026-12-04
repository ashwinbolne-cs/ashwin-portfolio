import { Compass, MapPin, User } from 'lucide-react'
import { ABOUT_PLACEHOLDER } from '../../data/sections'
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

const DETAIL_ICONS = [MapPin, Compass, User]

/**
 * About section presenting narrative placeholder text alongside structured
 * background metadata cards.
 */
export default function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="01 / About"
      title="About"
      description="[Section subtitle placeholder introducing background and perspective.]"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="space-y-4 lg:col-span-7">
          {ABOUT_PLACEHOLDER.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-ink-secondary"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <StaggerGroup className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {ABOUT_PLACEHOLDER.details.map((detail, index) => {
            const Icon = DETAIL_ICONS[index % DETAIL_ICONS.length]
            return (
              <StaggerItem key={detail.label}>
                <div className="surface-card flex h-full items-start gap-3.5 p-4 transition-colors duration-200 hover:border-edge-default">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-edge-default bg-surface-elevated text-accent-blue-bright">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-medium text-ink-muted">
                      {detail.label}
                    </p>
                    <p className="text-sm font-medium text-ink-primary">
                      {detail.value}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
      </div>
    </Section>
  )
}
