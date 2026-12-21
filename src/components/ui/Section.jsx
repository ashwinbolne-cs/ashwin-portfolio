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
      className={`scroll-mt-20 border-t border-edge-subtle py-section ${className}`}
    >
      <div className="container-shell">
        {(eyebrow || title || description) && (
          <Reveal>
            <header className="mb-8 max-w-2xl md:mb-10">
              {(eyebrow || title) && (
                <h2 className="font-display text-[clamp(1.125rem,0.7vw+0.95rem,1.5rem)] leading-tight font-normal tracking-wide text-accent-emerald-bright uppercase">
                  {eyebrow || title}
                </h2>
              )}
              {description && (
                <p className="mt-3 text-[0.9375rem] leading-[1.6] font-normal text-ink-secondary md:mt-3.5 md:text-[1rem]">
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
