import { ArrowRight, Mail } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { PROFILE } from '../../data/profile'
import { HERO_PLACEHOLDER } from '../../data/sections'
import { getInteractiveMotion } from '../../lib/motion'
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal'

/**
 * Primary hero section with restrained dark gradient accents and clearly
 * marked placeholder identity, role, summary, and overview highlights.
 */
export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const buttonMotion = getInteractiveMotion(prefersReducedMotion, -1)

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden py-16 md:py-24 lg:py-28"
    >
      <div className="container-shell grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <StaggerGroup immediate className="space-y-6 lg:col-span-7">
          <StaggerItem>
            <div className="inline-flex items-center gap-2 rounded-pill border border-edge-accent bg-accent-blue-soft px-3.5 py-1.5 text-xs font-medium text-accent-blue-bright">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent-blue-bright"
              />
              <span>{HERO_PLACEHOLDER.badge}</span>
            </div>
          </StaggerItem>

          <StaggerItem className="space-y-3">
            <h1 className="text-ink-primary">{PROFILE.name}</h1>
            <p className="font-display text-lg font-medium text-gradient-accent sm:text-xl md:text-2xl">
              {PROFILE.title}
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
              {HERO_PLACEHOLDER.summary}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <m.a
                href="#projects"
                {...buttonMotion}
                className="group inline-flex items-center gap-2 rounded-md bg-accent-blue px-5 py-2.5 text-sm font-medium text-ink-primary shadow-glow-blue transition-colors hover:bg-accent-blue-bright hover:text-ink-inverse"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </m.a>
              <m.a
                href="#contact"
                {...buttonMotion}
                className="inline-flex items-center gap-2 rounded-md border border-edge-default bg-surface px-5 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-edge-strong hover:bg-surface-elevated"
              >
                <Mail
                  className="h-4 w-4 text-accent-violet-bright"
                  aria-hidden="true"
                />
                <span>Contact</span>
              </m.a>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <aside className="lg:col-span-5">
          <Reveal immediate delay={0.14}>
            <div className="surface-card space-y-5 p-6 md:p-7">
              <div className="flex items-center justify-between border-b border-edge-subtle pb-4">
                <span className="font-mono text-xs tracking-wider text-ink-muted uppercase">
                  [Profile Overview Placeholder]
                </span>
                <span
                  className="h-2 w-2 rounded-full bg-accent-violet-bright"
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {HERO_PLACEHOLDER.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-md border border-edge-subtle bg-canvas-subtle/80 px-4 py-3"
                  >
                    <span className="text-xs text-ink-secondary">{item.label}</span>
                    <span className="font-mono text-sm font-medium text-ink-primary">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </section>
  )
}
