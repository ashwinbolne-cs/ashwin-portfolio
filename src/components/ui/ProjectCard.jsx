import {
  ArrowUpRight,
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
export default function ProjectCard({ project }) {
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

  return (
    <m.article
      whileHover={cardHover}
      className="group surface-card flex h-full w-full flex-col justify-between overflow-hidden transition-[border-color,box-shadow] duration-200 ease-out hover:border-edge-accent hover:shadow-glow-blue"
    >
      <div>
        <div className="relative flex aspect-[21/9] items-center justify-center overflow-hidden border-b border-edge-subtle bg-canvas-subtle">
          <div
            aria-hidden="true"
            className="bg-tech-grid pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-200 group-hover:opacity-90"
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright shadow-sm transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:border-edge-accent group-hover:shadow-glow-blue motion-safe:group-hover:scale-105">
            <PreviewIcon className="h-7 w-7" aria-hidden="true" />
          </div>
        </div>

        <div className="space-y-3 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-medium tracking-wide text-accent-teal-bright">
              {domainLabel}
            </p>
            {project.status && (
              <span className="inline-flex items-center gap-1 rounded-pill border border-edge-default bg-canvas-subtle px-2.5 py-0.5 font-mono text-xs text-ink-secondary">
                <Clock className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
                <span>{project.status}</span>
              </span>
            )}
          </div>

          <h3 className="text-[1.0625rem] leading-snug font-semibold text-ink-primary transition-colors duration-200 group-hover:text-accent-emerald-bright">
            {project.title}
          </h3>

          {problem && (
            <p className="text-justify-clean border-l-2 border-edge-accent/60 pl-3 text-[0.78125rem] leading-relaxed text-ink-muted">
              {problem}
            </p>
          )}

          <p className="text-justify-clean text-[0.875rem] leading-[1.6] text-ink-secondary">
            {project.description}
          </p>
        </div>
      </div>

      <div className="space-y-4 px-6 pb-6">
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-edge-subtle bg-canvas-subtle px-2.5 py-1 font-mono text-xs leading-tight text-ink-muted transition-colors duration-200 hover:border-edge-accent hover:bg-accent-emerald-soft hover:text-ink-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex min-h-[36px] flex-wrap items-center justify-between gap-3 border-t border-edge-subtle pt-4">
          {githubUrl ? (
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
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <Code2 className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              <span>Repository pending</span>
            </span>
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
      </div>
    </m.article>
  )
}