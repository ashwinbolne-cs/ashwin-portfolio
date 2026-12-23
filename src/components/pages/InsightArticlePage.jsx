import { ArrowLeft, Calendar, FileQuestion } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatInsightDate, getInsightBySlug } from '../../lib/insights'
import { Reveal } from '../ui/Reveal'

function isExternalHref(href) {
  return /^https?:\/\//i.test(href || '')
}

const MARKDOWN_COMPONENTS = {
  h1: ({ children }) => (
    <h2 className="mt-10 mb-4 text-left text-[1.5rem] leading-snug font-semibold tracking-tight text-ink-primary">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="mt-10 mb-4 border-b border-edge-subtle pb-2 text-left text-[1.375rem] leading-snug font-semibold tracking-tight text-ink-primary">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 mb-3 text-left text-[1.125rem] leading-snug font-semibold text-ink-primary">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-6 mb-2 text-left text-[1rem] leading-snug font-semibold text-ink-primary">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="mb-5 text-left text-[0.9375rem] leading-[1.78] text-ink-secondary md:text-[1rem]">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="mb-5 list-disc space-y-2 pl-6 text-[0.9375rem] leading-[1.72] text-ink-secondary marker:text-accent-emerald-bright md:text-[1rem]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-5 list-decimal space-y-2 pl-6 text-[0.9375rem] leading-[1.72] text-ink-secondary marker:font-mono marker:text-xs marker:text-accent-emerald-bright md:text-[1rem]">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  a: ({ href, children }) => {
    const external = isExternalHref(href)
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="font-medium text-accent-emerald-bright underline decoration-accent-emerald-bright/45 underline-offset-4 transition-colors duration-200 hover:text-ink-primary hover:decoration-accent-emerald-bright"
      >
        {children}
      </a>
    )
  },
  blockquote: ({ children }) => (
    <blockquote className="my-6 rounded-r-md border-l-2 border-accent-emerald-bright/70 bg-surface-elevated/60 px-4 py-3 text-ink-secondary">
      {children}
    </blockquote>
  ),
  pre: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-edge-accent/25 bg-[#0a0f0e] p-4 shadow-[0_14px_36px_-18px_rgba(0,0,0,0.75)]">
      <pre className="font-mono text-[0.8125rem] leading-[1.65] text-[#e2e8e6]">
        {children}
      </pre>
    </div>
  ),
  code: ({ className, children }) => {
    const isBlock = Boolean(className)
    if (isBlock) {
      return <code className={className}>{children}</code>
    }
    return (
      <code className="rounded border border-edge-subtle bg-surface-elevated px-1.5 py-0.5 font-mono text-[0.8125em] text-accent-teal-bright">
        {children}
      </code>
    )
  },
  img: ({ src, alt }) => (
    <figure className="my-7">
      <img
        src={src}
        alt={alt || ''}
        loading="lazy"
        className="mx-auto max-h-[520px] w-auto rounded-lg border border-edge-default bg-canvas-subtle object-contain"
      />
      {alt && (
        <figcaption className="mt-2 text-center text-xs text-ink-muted">
          {alt}
        </figcaption>
      )}
    </figure>
  ),
  hr: () => <hr className="my-8 border-edge-subtle" />,
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-edge-default">
      <table className="w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-edge-default bg-surface-elevated text-ink-primary">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2.5 font-mono text-xs font-medium">{children}</th>
  ),
  td: ({ children }) => (
    <td className="border-t border-edge-subtle px-4 py-2.5 text-ink-secondary">
      {children}
    </td>
  ),
}

/**
 * Individual Insights article view rendering Markdown content safely via
 * react-markdown + remark-gfm.
 */
export default function InsightArticlePage({ slug, onNavigate }) {
  const article = getInsightBySlug(slug)

  const handleBackToInsights = (event) => {
    event.preventDefault()
    onNavigate('/insights')
  }

  if (!article) {
    return (
      <section className="py-16 md:py-24">
        <div className="container-shell max-w-2xl">
          <Reveal immediate>
            <div className="surface-card flex flex-col items-center px-6 py-14 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-edge-default bg-surface-elevated text-ink-muted">
                <FileQuestion className="h-6 w-6" aria-hidden="true" />
              </div>
              <h1 className="text-xl font-semibold text-ink-primary">
                Article not found
              </h1>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
                The requested article does not exist or has not been published.
              </p>
              <a
                href="/insights"
                onClick={handleBackToInsights}
                className="mt-6 inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-surface-elevated px-4 py-2 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-edge-accent hover:text-accent-emerald-bright"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Insights</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    )
  }

  const formattedDate = formatInsightDate(article.date)

  return (
    <article className="py-12 md:py-16 lg:py-20">
      <div className="container-shell max-w-[50rem]">
        <Reveal immediate>
          <a
            href="/insights"
            onClick={handleBackToInsights}
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:text-accent-emerald-bright"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Insights</span>
          </a>

          <header className="holo-panel mb-10 p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span
                className={`rounded-pill border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                  article.category === 'Security Research'
                    ? 'border-cyan-400/35 bg-cyan-400/10 text-cyan-300'
                    : article.category === 'Lab Writeups'
                      ? 'border-edge-violet bg-accent-teal-soft text-accent-teal-bright'
                      : 'border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright'
                }`}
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

            <h1 className="text-left font-display text-[clamp(1.75rem,1.6vw+1.25rem,2.5rem)] leading-[1.15] font-semibold tracking-tight text-ink-primary">
              {article.title}
            </h1>

            {article.description && (
              <p className="mt-4 text-left text-[1rem] leading-[1.68] text-ink-secondary md:text-[1.0625rem]">
                {article.description}
              </p>
            )}
          </header>

          <div className="min-w-0">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={MARKDOWN_COMPONENTS}
            >
              {article.content}
            </ReactMarkdown>
          </div>

          <footer className="mt-12 border-t border-edge-subtle pt-6">
            <a
              href="/insights"
              onClick={handleBackToInsights}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-emerald-bright transition-colors duration-200 hover:text-ink-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all Insights</span>
            </a>
          </footer>
        </Reveal>
      </div>
    </article>
  )
}
