import { Reveal } from './Reveal'

/**
 * Reusable section shell enforcing consistent spacing, responsive container
 * width, and a single combined emerald heading across all page sections.
 */
export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 border-t border-edge-subtle py-section ${className}`}
    >
      <span
        aria-hidden="true"
        className="holo-top-hairline pointer-events-none absolute inset-x-0 top-0 h-px opacity-35"
      />
      <div className="container-shell">
        {(eyebrow || title || description) && (
          <Reveal>
            <header className="mb-8 max-w-2xl md:mb-10">
              {(eyebrow || title) && (
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-accent-emerald-bright shadow-[0_0_10px_rgba(52,211,153,0.75)]"
                  />
                  <h2 className="shrink-0 font-display text-[clamp(1.125rem,0.7vw+0.95rem,1.45rem)] leading-tight font-semibold tracking-[0.09em] text-accent-emerald-bright uppercase">
                    {eyebrow || title}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-gradient-to-r from-accent-emerald-bright/50 via-accent-teal-bright/25 to-transparent"
                  />
                </div>
              )}
              {description && (
                <p className="mt-3 text-[0.9375rem] leading-[1.68] font-normal text-ink-secondary md:mt-3.5 md:text-[1rem]">
                  {description}
                </p>
              )}
            </header>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
