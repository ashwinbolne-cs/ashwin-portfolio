import { Reveal } from './Reveal'

/**
 * Reusable section shell enforcing consistent spacing, responsive container
 * width, and typographic header hierarchy across all page sections.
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
            <header className="mb-10 max-w-2xl md:mb-12">
              {eyebrow && (
                <p className="mb-3 font-mono text-xs font-medium tracking-widest text-accent-blue-bright uppercase">
                  {eyebrow}
                </p>
              )}
              {title && <h2 className="text-ink-primary">{title}</h2>}
              {description && (
                <p className="mt-3 text-base leading-relaxed text-ink-secondary md:text-lg">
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
