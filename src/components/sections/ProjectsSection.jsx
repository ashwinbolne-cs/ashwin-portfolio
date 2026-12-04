import { ArrowUpRight, Folder } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { PROJECTS_PLACEHOLDER } from '../../data/sections'
import { getInteractiveMotion } from '../../lib/motion'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

/**
 * Projects section featuring modular placeholder cards with preview slots,
 * summaries, tags, and link placeholders.
 */
export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion()
  const cardMotion = getInteractiveMotion(prefersReducedMotion, -3)

  return (
    <Section
      id="projects"
      eyebrow="04 / Projects"
      title="Projects"
      description="[Section subtitle placeholder highlighting selected work and case studies.]"
    >
      <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS_PLACEHOLDER.map((project) => (
          <StaggerItem key={project.id} className="flex">
            <motion.article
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
                  <p className="font-mono text-xs text-accent-violet-bright">
                    {project.category}
                  </p>
                  <h3 className="text-ink-primary transition-colors duration-200 group-hover:text-accent-blue-bright">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4 px-6 pb-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={`${project.id}-${index}`}
                      className="rounded-md border border-edge-subtle bg-canvas-subtle px-2.5 py-1 font-mono text-xs text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-edge-subtle pt-4">
                  <span className="text-xs text-ink-muted transition-colors duration-200 group-hover:text-ink-secondary">
                    [Link Placeholder]
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-edge-subtle bg-surface-elevated text-ink-secondary transition-colors duration-200 group-hover:border-edge-accent group-hover:text-accent-blue-bright"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  )
}
