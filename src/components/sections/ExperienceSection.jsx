import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { EXPERIENCE_PLACEHOLDER } from '../../data/sections'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

/**
 * Experience section presenting chronological placeholder entries for roles
 * and organizations.
 */
export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      eyebrow="05 / Experience"
      title="Experience"
      description="[Section subtitle placeholder outlining professional or academic timeline.]"
    >
      <StaggerGroup className="space-y-4">
        {EXPERIENCE_PLACEHOLDER.map((entry) => (
          <StaggerItem key={entry.id}>
            <article className="surface-card grid gap-4 p-6 transition-colors duration-200 hover:border-edge-default md:grid-cols-12 md:gap-6">
              <div className="space-y-2 md:col-span-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-accent-blue-bright">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{entry.period}</span>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{entry.location}</span>
                </p>
              </div>

              <div className="space-y-2 md:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-edge-default bg-surface-elevated text-accent-violet-bright">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink-primary">
                      {entry.role}
                    </h3>
                    <p className="text-sm font-medium text-ink-secondary">
                      {entry.organization}
                    </p>
                  </div>
                </div>
                <p className="pt-1 text-sm leading-relaxed text-ink-secondary">
                  {entry.summary}
                </p>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  )
}
