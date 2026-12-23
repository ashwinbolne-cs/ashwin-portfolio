import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import {
  ALL_PROJECTS_CATEGORY,
  PROJECTS,
  PROJECT_CATEGORIES,
} from '../../data/projects'
import {
  MOTION_DURATION,
  MOTION_EASE,
  getInteractiveMotion,
} from '../../lib/motion'
import ProjectCard from '../ui/ProjectCard'
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

const FILTER_OPTIONS = [ALL_PROJECTS_CATEGORY, ...PROJECT_CATEGORIES]

/**
 * Projects section supporting category filtering across technical domains
 * while keeping project entries decoupled in src/data/projects.js.
 */
export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState(ALL_PROJECTS_CATEGORY)
  const [hasFiltered, setHasFiltered] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const filterMotion = getInteractiveMotion(prefersReducedMotion, -1)

  const filteredProjects =
    activeCategory === ALL_PROJECTS_CATEGORY
      ? PROJECTS
      : PROJECTS.filter((project) => project.type === activeCategory)

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setHasFiltered(true)
  }

  return (
    <Section
      id="projects"
      eyebrow="03 / Projects"
      title="Projects"
      description="Building practical security tools and research projects to investigate vulnerabilities, strengthen digital systems, and explore emerging security challenges."
    >
      <Reveal>
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeCategory === category
            return (
              <m.button
                key={category}
                type="button"
                {...filterMotion}
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`rounded-pill border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright shadow-sm'
                    : 'border-edge-default bg-surface text-ink-secondary hover:border-edge-accent hover:text-ink-primary'
                }`}
              >
                {category}
              </m.button>
            )
          })}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <m.div
          key={activeCategory}
          initial={
            prefersReducedMotion || !hasFiltered
              ? false
              : { opacity: 0, y: 8 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE }}
        >
          {filteredProjects.length > 0 ? (
            <StaggerGroup
              immediate={hasFiltered}
              className="grid items-stretch gap-6 md:grid-cols-2"
            >
              {filteredProjects.map((project, index) => (
                <StaggerItem key={project.id} className="flex h-full">
                  <ProjectCard project={project} index={index} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          ) : (
            <div className="surface-card p-8 text-center">
              <p className="text-sm text-ink-muted">
                No projects listed in this category yet.
              </p>
            </div>
          )}
        </m.div>
      </AnimatePresence>
    </Section>
  )
}
