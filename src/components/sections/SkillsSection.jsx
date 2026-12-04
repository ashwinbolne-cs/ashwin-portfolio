import { Layers } from 'lucide-react'
import { SKILLS_PLACEHOLDER } from '../../data/sections'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

/**
 * Skills section organized into categorized placeholder groups.
 */
export default function SkillsSection() {
  return (
    <Section
      id="skills"
      eyebrow="03 / Skills"
      title="Skills"
      description="[Section subtitle placeholder summarizing core capabilities and tools.]"
    >
      <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS_PLACEHOLDER.map((group) => (
          <StaggerItem key={group.id} className="flex">
            <article className="surface-card w-full space-y-4 p-6 transition-colors duration-200 hover:border-edge-default">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-edge-accent bg-accent-blue-soft text-accent-blue-bright">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-ink-primary">
                  {group.category}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill, index) => (
                  <li
                    key={`${group.id}-${index}`}
                    className="rounded-md border border-edge-subtle bg-canvas-subtle px-3 py-1.5 text-xs font-medium text-ink-secondary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  )
}
