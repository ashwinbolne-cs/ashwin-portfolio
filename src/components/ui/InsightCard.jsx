import { ArrowRight, Calendar } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { formatInsightDate } from '../../lib/insights'
import { MOTION_DURATION, MOTION_EASE } from '../../lib/motion'

const CATEGORY_BADGE_STYLES = {
  'Technical Articles':
    'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright',
  'Security Research':
    'border-cyan-400/35 bg-cyan-400/10 text-cyan-300',
  'Lab Writeups':
    'border-edge-violet bg-accent-teal-soft text-accent-teal-bright',
}

/**
 * Article summary card displayed on the Insights listing page.
 */
export default function InsightCard({ article, onNavigate }) {
  const prefersReducedMotion = useReducedMotion()
  const cardHover = prefersReducedMotion
    ? undefined
    : {
        y: -4,
        transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASE },
      }

  const href = `/insights/${encodeURIComponent(article.slug)}`
  const formattedDate = formatInsightDate(article.date)
  const isResearch = article.category === 'Security Research'
  const badgeClass =
    CATEGORY_BADGE_STYLES[article.category] ??
    'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright'

  const handleClick = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <m.article
      whileHover={cardHover}
      className={`holo-panel group flex h-full w-full flex-col p-6 ${
        isResearch ? 'holo-panel-accent' : ''
      }`}
    >
      <span aria-hidden="true" className="holo-scan-overlay" />

      <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`rounded-pill border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badgeClass}`}
        >
          {article.category}
        </span>

        {formattedDate && (
          <time
            dateTime={article.date}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted"
          >
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{formattedDate}</span>
          </time>
        )}
      </div>

      <h2 className="relative mb-2.5 text-left font-display text-[1.1875rem] leading-snug font-semibold tracking-tight text-ink-primary transition-colors duration-200 group-hover:text-accent-emerald-bright">
        <a
          href={href}
          onClick={handleClick}
          className="focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {article.title}
        </a>
      </h2>

      {article.description && (
        <p className="relative text-left text-[0.875rem] leading-[1.68] text-ink-secondary">
          {article.description}
        </p>
      )}

      <div className="relative mt-auto pt-5">
        <div className="border-t border-edge-subtle pt-4">
          <a
            href={href}
            onClick={handleClick}
            aria-label={`Read article: ${article.title}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-emerald-bright transition-colors duration-200 hover:text-ink-primary"
          >
            <span>Read article</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </m.article>
  )
}
