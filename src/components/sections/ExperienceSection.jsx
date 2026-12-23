import { EXPERIENCE } from '../../data/experience'
import ExperienceCard from '../ui/ExperienceCard'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

/**
 * Experience section presenting chronological entries sourced from src/data/experience.js.
 */
export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      eyebrow="04 / Experience"
      title="Experience"
      description="Professional experience and independent security research, reflecting my journey across software engineering and cybersecurity."
    >
      {EXPERIENCE.length > 0 ? (
        <StaggerGroup className="space-y-4">
          {EXPERIENCE.map((entry) => (
            <StaggerItem key={entry.id}>
              <ExperienceCard experience={entry} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      ) : (
        <div className="surface-card p-8 text-center">
          <p className="text-sm text-ink-muted">
            No experience entries listed yet.
          </p>
        </div>
      )}
    </Section>
  )
}
