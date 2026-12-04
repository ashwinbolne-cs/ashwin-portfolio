import { Microscope } from 'lucide-react'
import { RESEARCH_AREAS_PLACEHOLDER } from '../../data/sections'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

/**
 * Research Areas section displaying structured placeholder cards for core
 * topics of study or exploration.
 */
export default function ResearchAreasSection() {
  return (
    <Section
      id="research"
      eyebrow="02 / Research Areas"
      title="Research Areas"
      description="[Section subtitle placeholder outlining primary themes and inquiry domains.]"
    >
      <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {RESEARCH_AREAS_PLACEHOLDER.map((area) => (
          <StaggerItem key={area.id} className="flex">
            <article className="surface-card flex w-full flex-col justify-between gap-5 p-6 transition-colors duration-200 hover:border-edge-default">
              <div className="space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-edge-violet bg-accent-violet-soft text-accent-violet-bright">
                  <Microscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-ink-primary">{area.title}</h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {area.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-edge-subtle pt-4">
                {area.tags.map((tag, index) => (
                  <span
                    key={`${area.id}-${index}`}
                    className="rounded-pill border border-edge-subtle bg-canvas-subtle px-2.5 py-1 font-mono text-xs text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  )
}
