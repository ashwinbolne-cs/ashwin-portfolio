import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  FileSearch,
  Radar,
  ShieldCheck,
} from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion'

const PROJECT_ICONS = {
  'api-security-framework': ShieldCheck,
  'attack-surface-platform': Radar,
  'llm-ai-security-lab': Cpu,
  'vulnerability-analysis-platform': FileSearch,
}

/**
 * Reusable project presentation card decoupled from project data storage.
 */
export default function ProjectCard({ project, index }) {
  const prefersReducedMotion = useReducedMotion()
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }
  const technologies = project.technologies ?? []
  const githubUrl =
    typeof project.githubUrl === 'string' ? project.githubUrl.trim() : ''
  const liveDemoUrl =
    typeof project.liveDemoUrl === 'string' ? project.liveDemoUrl.trim() : ''
  const problem =
    typeof project.problem === 'string' ? project.problem.trim() : ''
  const PreviewIcon = PROJECT_ICONS[project.id] ?? ShieldCheck
  const domainLabel = project.type || project.category
  const isPlanned =
    typeof project.status === 'string' &&
    project.status.trim().toLowerCase() === 'planned'
  const isAiProject = project.category === 'AI Security'
  const projectCode =
    typeof index === 'number'
      ? `PRJ-${String(index + 1).padStart(2, '0')}`
      : null

  const hasLinks = Boolean(githubUrl || liveDemoUrl)

  return (
    <m.article
      whileHover={cardHover}
      className={`group holo-panel flex h-full w-full flex-col ${
        isAiProject ? 'holo-panel-accent' : ''
      }`}
    >
      <span aria-hidden="true" className="holo-scan-overlay" />

      <div className="relative flex h-32 shrink-0 items-center justify-center overflow-hidden border-b border-edge-subtle bg-canvas-subtle/90 sm:h-36">
        <div
          aria-hidden="true"
          className="holo-grid-subtle pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isAiProject
              ? 'radial-gradient(50% 70% at 50% 50%, rgba(34, 211, 238, 0.16), transparent 72%)'
              : 'radial-gradient(50% 70% at 50% 50%, rgba(16, 185, 129, 0.14), transparent 72%)',
          }}
        />

        {projectCode && (
          <span className="absolute top-3 left-3.5 font-mono text-[10.5px] tracking-[0.08em] text-ink-muted">
            {projectCode}
          </span>
        )}

        {project.category && (
          <span className="absolute top-3 right-3.5 font-mono text-[10.5px] tracking-[0.05em] text-accent-teal-bright/85 uppercase">
            {project.category}
          </span>
        )}

        <div
          className={`relative flex h-13 w-13 items-center justify-center rounded-xl border transition-[transform,border-color,box-shadow] duration-200 ease-out motion-safe:group-hover:scale-105 ${
            isAiProject
              ? 'border-cyan-400/45 bg-cyan-400/12 text-cyan-300 shadow-[0_0_28px_-8px_rgba(34,211,238,0.5)]'
              : 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]'
          }`}
        >
          <PreviewIcon className="h-6 w-6" aria-hidden="true" />
        </div>
      </div>

      <div className="relative flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-medium tracking-wide text-accent-teal-bright">
            {domainLabel}
          </p>
          {project.status && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                isPlanned
                  ? 'border-dashed border-edge-default bg-canvas-subtle/80 text-ink-secondary'
                  : 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright'
              }`}
            >
              {isPlanned ? (
                <Clock
                  className="h-3 w-3 shrink-0 text-amber-400/90"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="h-3 w-3 shrink-0 text-accent-emerald-bright"
                  aria-hidden="true"
                />
              )}
              <span>{project.status}</span>
            </span>
          )}
        </div>

        <h3 className="mb-3 text-left text-[1.0625rem] leading-snug font-semibold text-ink-primary transition-colors duration-200 group-hover:text-accent-emerald-bright">
          {project.title}
        </h3>

        {problem && (
          <p className="mb-3.5 rounded-r border-l-2 border-edge-accent/65 bg-canvas-subtle/50 py-2 pr-2.5 pl-3 text-left text-[0.8125rem] leading-[1.55] text-ink-muted">
            {problem}
          </p>
        )}

        <p className="text-left text-[0.875rem] leading-[1.68] text-ink-secondary">
          {project.description}
        </p>

        {(technologies.length > 0 || hasLinks) && (
          <div className="mt-auto pt-5">
            {technologies.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-edge-subtle pt-4">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-edge-subtle bg-canvas-subtle/90 px-2.5 py-1 font-mono text-xs leading-tight text-ink-muted transition-colors duration-200 hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-ink-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {hasLinks && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-edge-subtle pt-4">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:text-accent-emerald-bright"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                {liveDemoUrl && (
                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live demo`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-surface-elevated px-2.5 py-1.5 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-edge-accent hover:text-accent-emerald-bright"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </m.article>
  )
}