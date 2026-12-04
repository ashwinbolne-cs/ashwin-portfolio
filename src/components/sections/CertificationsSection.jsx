import { Award } from 'lucide-react'
import { CERTIFICATIONS_PLACEHOLDER } from '../../data/sections'
import Section from '../ui/Section'

/**
 * Certifications section displaying placeholder cards for credentials and
 * issuing organizations.
 */
export default function CertificationsSection() {
  return (
    <Section
      id="certifications"
      eyebrow="06 / Certifications"
      title="Certifications"
      description="[Section subtitle placeholder listing credentials, training, or verifications.]"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS_PLACEHOLDER.map((cert) => (
          <article
            key={cert.id}
            className="surface-card flex flex-col justify-between gap-4 p-6 transition-colors hover:border-edge-default"
          >
            <div className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-edge-accent bg-accent-blue-soft text-accent-blue-bright">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-ink-primary">
                {cert.title}
              </h3>
              <p className="text-sm text-ink-secondary">{cert.issuer}</p>
            </div>

            <div className="space-y-1 border-t border-edge-subtle pt-4 font-mono text-xs text-ink-muted">
              <p>{cert.date}</p>
              <p>{cert.credentialId}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
