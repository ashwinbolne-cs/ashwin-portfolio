import { CERTIFICATIONS } from '../../data/certifications'
import CertificationCard from '../ui/CertificationCard'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'

/**
 * Certifications section displaying credential entries sourced from
 * src/data/certifications.js.
 */
export default function CertificationsSection() {
  return (
    <Section
      id="certifications"
      eyebrow="06 / Certifications"
      title="Certifications"
      description="[Section subtitle placeholder listing credentials, training, or verifications.]"
    >
      {CERTIFICATIONS.length > 0 ? (
        <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <StaggerItem key={cert.id} className="flex">
              <CertificationCard certification={cert} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      ) : (
        <div className="surface-card p-8 text-center">
          <p className="text-sm text-ink-muted">
            [No certifications listed yet.]
          </p>
        </div>
      )}
    </Section>
  )
}
