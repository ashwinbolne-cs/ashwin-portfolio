import { Briefcase, Calendar, MapPin } from 'lucide-react'

function formatDateRange(startDate, endDate) {
  const start = typeof startDate === 'string' ? startDate.trim() : ''
  const end = typeof endDate === 'string' ? endDate.trim() : ''

  if (start && end) {
    return `${start} – ${end}`
  }

  return start || end
}

/**
 * Reusable experience presentation card decoupled from experience data storage.
 */
export default function ExperienceCard({ experience }) {
  const technologies = experience.technologies ?? []
  const dateRange = formatDateRange(experience.startDate, experience.endDate)

  return (
    <article className="surface-card grid gap-4 p-6 transition-colors duration-200 hover:border-edge-default md:grid-cols-12 md:gap-6">
      <div className="space-y-2.5 md:col-span-4">
        {dateRange && (
          <div className="inline-flex items-center gap-2 font-mono text-xs text-accent-blue-bright">
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dateRange}</span>
          </div>
        )}

        {experience.employmentType && (
          <div>
            <span className="inline-block rounded-pill border border-edge-subtle bg-canvas-subtle px-2.5 py-0.5 font-mono text-xs text-ink-muted">
              {experience.employmentType}
            </span>
          </div>
        )}

        {experience.location && (
          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{experience.location}</span>
          </p>
        )}
      </div>

      <div className="space-y-3 md:col-span-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-edge-default bg-surface-elevated text-accent-violet-bright">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-ink-primary">
              {experience.role}
            </h3>
            <p className="text-sm font-medium text-ink-secondary">
              {experience.organization}
            </p>
          </div>
        </div>

        {experience.description && (
          <p className="text-sm leading-relaxed text-ink-secondary">
            {experience.description}
          </p>
        )}

        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {technologies.map((tech, index) => (
              <span
                key={`${experience.id}-tech-${index}`}
                className="rounded-md border border-edge-subtle bg-canvas-subtle px-2.5 py-1 font-mono text-xs text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
