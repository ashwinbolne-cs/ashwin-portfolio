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
        <div className="relative pl-6 md:pl-8">
          <span
            aria-hidden="true"
            className="holo-timeline-rail pointer-events-none absolute top-2 bottom-2 left-[7px] w-[2px] rounded-full md:left-[9px]"
          />
          <StaggerGroup className="space-y-6">
            {EXPERIENCE.map((entry) => {
              const isIndependent = entry.kind === 'independent'
              return (
                <StaggerItem key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border md:-left-8 md:h-5 md:w-5 ${
                      isIndependent
                        ? 'border-accent-teal-bright bg-canvas shadow-[0_0_12px_rgba(45,212,191,0.55)]'
                        : 'border-accent-emerald-bright bg-canvas shadow-[0_0_12px_rgba(52,211,153,0.5)]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full md:h-2 md:w-2 ${
                        isIndependent
                          ? 'intel-node-pulse bg-accent-teal-bright'
                          : 'bg-accent-emerald-bright'
                      }`}
                    />
                  </span>
                  <ExperienceCard experience={entry} />
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </div>
      ) : (
        <div className="holo-panel p-8 text-center">
          <p className="text-sm text-ink-muted">
            No experience entries listed yet.
          </p>
        </div>
      )}
    </Section>
  )
}
