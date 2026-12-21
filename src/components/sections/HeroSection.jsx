import { ArrowRight, Download, Mail } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { PROFILE } from '../../data/profile'
import { getInteractiveMotion } from '../../lib/motion'
import CyberHeroEnvironment from '../hero/CyberHeroEnvironment'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'

const RESUME_URL = '/resume.pdf'
const RESUME_FILENAME = 'Ashwin-Bolne-Resume.pdf'
// Flip to true after adding public/resume.pdf
const RESUME_AVAILABLE = false

/**
 * Refined portfolio hero prioritizing identity, role, concise introduction,
 * and clear CTAs alongside the frameless 3D baby robot experience.
 */
export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const buttonMotion = getInteractiveMotion(prefersReducedMotion, -1)

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden py-8 md:py-12 lg:py-14"
    >
      {/* Subtle masked technical grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75"
      />

      <div className="container-shell relative grid items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-8">
        <StaggerGroup
          immediate
          className="order-2 space-y-4 lg:order-1 lg:col-span-5"
        >
          <StaggerItem className="space-y-2.5 text-center lg:text-left">
            <h1 className="text-[clamp(2.25rem,3vw+1rem,3.25rem)] leading-[1.06] font-semibold tracking-tight text-ink-primary">
              {PROFILE.name}
            </h1>
            <p className="font-display text-[clamp(1.0625rem,0.5vw+0.875rem,1.3125rem)] leading-snug font-medium text-gradient-accent">
              {PROFILE.title}
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="text-justify-clean mx-auto max-w-md text-[0.9375rem] leading-[1.65] font-normal text-ink-secondary md:max-w-lg md:text-[1rem] lg:mx-0">
              {PROFILE.summary}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="space-y-2 pt-1">
              <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <m.a
                    href="#projects"
                    {...buttonMotion}
                    className="group inline-flex items-center gap-1.5 rounded-md bg-accent-emerald px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap text-[#f4f8f6] shadow-glow-blue transition-colors duration-200 hover:bg-accent-emerald-bright hover:text-ink-inverse"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </m.a>
                  <m.a
                    href="#contact"
                    {...buttonMotion}
                    className="inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-surface px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap text-ink-primary transition-colors duration-200 hover:border-edge-strong hover:bg-surface-elevated"
                  >
                    <Mail
                      className="h-3.5 w-3.5 text-ink-secondary"
                      aria-hidden="true"
                    />
                    <span>Get in Touch</span>
                  </m.a>
                </div>
                {RESUME_AVAILABLE ? (
                  <m.a
                    href={RESUME_URL}
                    download={RESUME_FILENAME}
                    {...buttonMotion}
                    className="group inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-surface px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap text-ink-primary transition-colors duration-200 hover:border-edge-accent hover:bg-surface-elevated"
                  >
                    <Download
                      className="h-3.5 w-3.5 text-accent-emerald-bright transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>Download Resume</span>
                  </m.a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-describedby="resume-unavailable-note"
                    title="Resume PDF not added yet (public/resume.pdf)"
                    className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-md border border-dashed border-edge-default bg-surface/60 px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap text-ink-muted opacity-80"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Resume</span>
                  </button>
                )}
              </div>
              {!RESUME_AVAILABLE && (
                <p
                  id="resume-unavailable-note"
                  className="text-center text-[11px] text-ink-muted lg:text-left"
                >
                  Resume PDF not added yet (place it at{' '}
                  <code className="font-mono text-[10.5px] text-ink-secondary">
                    public/resume.pdf
                  </code>
                  ).
                </p>
              )}
            </div>
          </StaggerItem>
        </StaggerGroup>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <CyberHeroEnvironment />
        </div>
      </div>
    </section>
  )
}