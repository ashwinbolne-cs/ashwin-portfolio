import { useMemo, useState } from 'react'
import { ArrowLeft, BookOpen, Search, X } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import {
  ALL_INSIGHTS_CATEGORY,
  INSIGHT_CATEGORIES,
  getPublishedInsights,
} from '../../lib/insights'
import { getInteractiveMotion } from '../../lib/motion'
import InsightCard from '../ui/InsightCard'
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal'

const FILTER_OPTIONS = [ALL_INSIGHTS_CATEGORY, ...INSIGHT_CATEGORIES]

/**
 * Dedicated Insights listing page supporting category filtering, search,
 * and clean empty states when no articles are published or matched.
 */
export default function InsightsPage({ onNavigate }) {
  const prefersReducedMotion = useReducedMotion()
  const filterMotion = getInteractiveMotion(prefersReducedMotion, -1)

  const [activeCategory, setActiveCategory] = useState(ALL_INSIGHTS_CATEGORY)
  const [searchQuery, setSearchQuery] = useState('')

  const allArticles = useMemo(() => getPublishedInsights(), [])
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredArticles = useMemo(() => {
    return allArticles.filter((article) => {
      const matchesCategory =
        activeCategory === ALL_INSIGHTS_CATEGORY ||
        article.category === activeCategory

      if (!matchesCategory) return false
      if (!normalizedQuery) return true

      return (
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.description.toLowerCase().includes(normalizedQuery) ||
        article.category.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [allArticles, activeCategory, normalizedQuery])

  const hasActiveFilters =
    activeCategory !== ALL_INSIGHTS_CATEGORY || Boolean(normalizedQuery)

  const handleResetFilters = () => {
    setActiveCategory(ALL_INSIGHTS_CATEGORY)
    setSearchQuery('')
  }

  const handleBackHome = (event) => {
    event.preventDefault()
    onNavigate('/')
  }

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="container-shell">
        <Reveal immediate>
          <a
            href="/"
            onClick={handleBackHome}
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:text-accent-emerald-bright"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </a>

          <header className="mb-8 max-w-2xl md:mb-10">
            <div className="mb-3 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent-emerald-bright shadow-[0_0_10px_rgba(52,211,153,0.75)]"
              />
              <span className="font-mono text-xs font-medium tracking-[0.1em] text-accent-emerald-bright uppercase">
                Publication / Insights
              </span>
            </div>
            <h1 className="font-display text-[clamp(1.875rem,1.6vw+1.25rem,2.625rem)] leading-tight font-semibold tracking-tight text-ink-primary">
              Insights
            </h1>
            <p className="mt-3 text-left text-[0.9375rem] leading-[1.7] text-ink-secondary md:text-[1rem]">
              Technical articles, security research notes, and hands-on lab
              writeups exploring application security, vulnerabilities, and AI
              security.
            </p>
          </header>

          {/* Controls: category filters + search */}
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter insights by category"
              className="flex flex-wrap gap-2"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeCategory === category
                return (
                  <m.button
                    key={category}
                    type="button"
                    {...filterMotion}
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-pill border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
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

            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="insights-search" className="sr-only">
                Search insights
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="insights-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-md border border-edge-default bg-surface py-2 pr-9 pl-9 text-sm text-ink-primary transition-[border-color,box-shadow] duration-200 placeholder:text-ink-muted hover:border-edge-strong focus:border-accent-emerald-bright focus:ring-2 focus:ring-accent-emerald/25 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-ink-muted transition-colors duration-200 hover:text-ink-primary"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {filteredArticles.length > 0 ? (
          <StaggerGroup immediate className="grid items-stretch gap-6 md:grid-cols-2">
            {filteredArticles.map((article) => (
              <StaggerItem key={article.slug} className="flex h-full">
                <InsightCard article={article} onNavigate={onNavigate} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        ) : (
          <Reveal immediate>
            <div className="holo-panel flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-edge-accent bg-accent-emerald-soft text-accent-emerald-bright">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>

              {allArticles.length === 0 ? (
                <>
                  <h2 className="text-lg font-semibold text-ink-primary">
                    No articles published yet
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
                    Technical articles, security research notes, and lab
                    writeups will appear here as they are published.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-lg font-semibold text-ink-primary">
                    No matching articles found
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
                    No published entries match the current category or search
                    term.
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-5 rounded-md border border-edge-default bg-surface-elevated px-4 py-2 text-xs font-medium text-ink-primary transition-colors duration-200 hover:border-edge-accent hover:text-accent-emerald-bright"
                    >
                      Reset filters
                    </button>
                  )}
                </>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
