import { Award, ExternalLink } from 'lucide-react'

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Reusable certification presentation card decoupled from certification data.
 */
export default function CertificationCard({ certification }) {
  const issueDate = cleanText(certification.issueDate)
  const expiryDate = cleanText(certification.expiryDate)
  const credentialId = cleanText(certification.credentialId)
  const credentialUrl = cleanText(certification.credentialUrl)

  return (
    <article className="surface-card flex w-full flex-col justify-between gap-4 p-6 transition-colors duration-200 hover:border-edge-default">
      <div className="space-y-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-edge-accent bg-accent-blue-soft text-accent-blue-bright">
          <Award className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="text-base font-semibold text-ink-primary">
          {certification.name}
        </h3>
        <p className="text-sm text-ink-secondary">{certification.issuer}</p>
      </div>

      {(issueDate || expiryDate || credentialId || credentialUrl) && (
        <div className="space-y-1.5 border-t border-edge-subtle pt-4 font-mono text-xs text-ink-muted">
          {issueDate && <p>{issueDate}</p>}
          {expiryDate && <p>Expires: {expiryDate}</p>}
          {credentialId && <p>{credentialId}</p>}
          {credentialUrl && (
            <div className="pt-1">
              <a
                href={credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${certification.name} credential`}
                className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-accent-blue-bright transition-colors duration-200 hover:text-ink-primary"
              >
                <span>Verify Credential</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      )}
    </article>
  )
}
