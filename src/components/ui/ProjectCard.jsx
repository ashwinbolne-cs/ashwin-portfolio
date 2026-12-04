import { ArrowUpRight, Code2, Folder } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { getInteractiveMotion } from '../../lib/motion'

/**
 * Reusable project presentation card decoupled from project data storage.
 */
export default function ProjectCard({ project }) {
  const prefersReducedMotion = useReducedMotion()
  const cardMotion = getInteractiveMotion(prefersReducedMotion, -3)
  const technologies = project.technologies ?? []
  const githubUrl =
    typeof project.githubUrl === 'string' ? project.githubUrl.trim() : ''
  const liveDemoUrl =
    typeof project.liveDemoUrl === 'string' ? project.liveDemoUrl.trim() : ''

  return (
    <m.article
      {...cardMotion}
      className="group surface-card flex w-full flex-col justify-between overflow-hidden transition-colors duration-200 hover:border-edge-strong"
    >
      <div>
        <div className="flex aspect-video items-center justify-center border-b border-edge-subtle bg-canvas-subtle">
          <div className="flex flex-col items-center gap-2 text-ink-muted transition-colors duration-200 group-hover:text-ink-secondary">
            <Folder
              className="h-6 w-6 text-accent-blue-bright/80 transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            />
            <span className="font-mono text-xs">[Preview Placeholder]</span>
          </div>
        </div>

        <div className="space-y-3 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-accent-violet-bright">
              {project.category}
            </p>
            {project.status && (
              <span className="rounded-pill border border-edge-subtle bg-canvas-subtle px-2.5 py-0.5 font-mono text-xs text-ink-muted">
                {project.status}
              </span>
            )}
          </div>

          <h3 className="text-ink-primary transition-colors duration-200 group-hover:text-accent-blue-bright">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {project.description}
          </p>
        </div>
      </div>

      <div className="space-y-4 px-6 pb-6">
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <span
                key={`${project.id}-tech-${index}`}
                className="rounded-md border border-edge-subtle bg-canvas-subtle px-2.5 py-1 font-mono text-xs text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-edge-subtle pt-4">
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:text-accent-blue-bright"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted transition-colors duration-200 group-hover:text-ink-secondary">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>[Repository Placeholder]</span>
            </span>
          )}

          {liveDemoUrl ? (
            <a
              href={liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-surface-elevated px-2.5 py-1.5 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-edge-accent hover:text-accent-blue-bright"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-xs text-ink-muted">
              <span>[Demo Placeholder]</span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-edge-subtle bg-surface-elevated text-ink-secondary transition-colors duration-200 group-hover:border-edge-accent group-hover:text-accent-blue-bright"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </span>
          )}
        </div>
      </div>
    </m.article>
  )
}
