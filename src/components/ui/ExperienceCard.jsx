import { Briefcase, Calendar, MapPin, ShieldCheck } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion'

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
 * Visually distinguishes formal employment from independent research.
 */
export default function ExperienceCard({ experience }) {
  const prefersReducedMotion = useReducedMotion()
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }
  const technologies = experience.technologies ?? []
  const dateRange = formatDateRange(experience.startDate, experience.endDate)
  const isIndependent = experience.kind === 'independent'
  const Icon = isIndependent ? ShieldCheck : Briefcase

  return (
    <m.article
      whileHover={cardHover}
      className={`surface-card group grid gap-4 p-5 transition-[border-color,box-shadow] duration-200 ease-out hover:border-edge-accent hover:shadow-glow-blue md:grid-cols-12 md:gap-6 md:p-6 ${
        isIndependent
          ? 'border-dashed border-edge-violet/60'
          : 'border-l-2 border-l-accent-emerald-bright'
      }`}
    >
      <div className="space-y-2.5 md:col-span-4">
        {dateRange && (
          <div
            className={`inline-flex items-center gap-2 font-mono text-xs ${
              isIndependent
                ? 'text-accent-teal-bright'
                : 'text-accent-emerald-bright'
            }`}
          >
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dateRange}</span>
          </div>
        )}

        {experience.employmentType && (
          <div>
            <span
              className={`inline-block rounded-pill border px-2.5 py-0.5 font-mono text-xs ${
                isIndependent
                  ? 'border-edge-violet bg-accent-teal-soft text-accent-teal-bright'
                  : 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright'
              }`}
            >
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
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:border-edge-accent group-hover:shadow-glow-blue motion-safe:group-hover:scale-105 ${
              isIndependent
                ? 'border-edge-violet bg-accent-teal-soft text-accent-teal-bright'
                : 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-[1.0625rem] leading-snug font-semibold text-ink-primary">
              {experience.role}
            </h3>
            <p className="text-sm font-medium text-ink-secondary">
              {experience.organization}
            </p>
          </div>
        </div>

        {experience.description && (
          <p className="text-justify-clean text-[0.875rem] leading-[1.6] text-ink-secondary">
            {experience.description}
          </p>
        )}

        {technologies.length > 0 && (
          <div className="space-y-2 pt-1">
            {experience.tagsLabel && (
              <p className="font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                {experience.tagsLabel}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-edge-subtle bg-canvas-subtle px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors duration-200 hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-ink-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </m.article>
  )
}