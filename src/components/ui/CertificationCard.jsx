import {
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Shield,
  Terminal,
} from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion'

const ICON_MAP = {
  award: Award,
  shield: Shield,
  terminal: Terminal,
}

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Reusable certification and security training card decoupled from data storage.
 * Visually distinguishes completed certifications from ongoing training platforms.
 */
export default function CertificationCard({ certification }) {
  const prefersReducedMotion = useReducedMotion()
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }
  const provider = cleanText(certification.provider ?? certification.issuer)
  const platform = cleanText(certification.platform)
  const type = cleanText(certification.type)
  const status = cleanText(certification.status)
  const issueDate = cleanText(certification.issueDate)
  const expiryDate = cleanText(certification.expiryDate)
  const credentialId = cleanText(certification.credentialId)
  const credentialUrl = cleanText(certification.credentialUrl)

  const isTraining = certification.kind === 'training'
  const showCredentialUrl = !isTraining && Boolean(credentialUrl)
  const Icon = ICON_MAP[certification.icon] ?? (isTraining ? Shield : Award)
  const StatusIcon = status === 'Completed' ? CheckCircle2 : BookOpen

  const metadataRows = [
    provider ? { label: 'Provider', value: provider } : null,
    platform ? { label: 'Platform', value: platform } : null,
    type ? { label: 'Type', value: type } : null,
  ].filter(Boolean)

  return (
    <m.article
      whileHover={cardHover}
      className={`surface-card group flex h-full w-full flex-col justify-between gap-5 p-6 transition-[border-color,box-shadow] duration-200 ease-out hover:border-edge-accent hover:shadow-glow-blue ${
        isTraining
          ? 'border-dashed border-edge-violet/60'
          : 'border-l-2 border-l-accent-emerald-bright'
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-[transform,border-color,box-shadow] duration-200 ease-out group-hover:border-edge-accent group-hover:shadow-glow-blue motion-safe:group-hover:scale-105 ${
              isTraining
                ? 'border-edge-violet bg-accent-teal-soft text-accent-teal-bright'
                : 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>

          {status && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-0.5 font-mono text-xs whitespace-nowrap transition-[border-color,background-color] duration-200 group-hover:border-edge-accent ${
                isTraining
                  ? 'border-edge-violet bg-accent-teal-soft text-accent-teal-bright'
                  : 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright'
              }`}
            >
              <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{status}</span>
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase">
            {isTraining ? 'Security Training' : 'Certification'}
          </p>
          <h3 className="text-base leading-snug font-semibold text-ink-primary">
            {certification.name}
          </h3>
        </div>
      </div>

      {(metadataRows.length > 0 ||
        issueDate ||
        expiryDate ||
        credentialId ||
        showCredentialUrl) && (
        <div className="space-y-3 border-t border-edge-subtle pt-4">
          {metadataRows.length > 0 && (
            <dl className="space-y-2 text-xs">
              {metadataRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-3"
                >
                  <dt className="shrink-0 font-mono text-ink-muted">
                    {row.label}
                  </dt>
                  <dd className="text-right font-medium text-ink-secondary">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {(issueDate || expiryDate || credentialId || showCredentialUrl) && (
            <div className="space-y-1.5 border-t border-edge-subtle pt-3 font-mono text-xs text-ink-muted">
              {issueDate && <p>{issueDate}</p>}
              {expiryDate && <p>Expires: {expiryDate}</p>}
              {credentialId && <p>{credentialId}</p>}
              {showCredentialUrl && (
                <div className="pt-1">
                  <a
                    href={credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${certification.name} credential (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-accent-emerald-bright transition-colors duration-200 hover:text-ink-primary"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </m.article>
  )
}
