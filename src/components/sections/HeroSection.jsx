import { ArrowRight, Download, Mail } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { PROFILE } from '../../data/profile'
import { getInteractiveMotion } from '../../lib/motion'
import CyberHeroEnvironment from '../hero/CyberHeroEnvironment'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'

const RESUME_URL = '/documents/resume/Ashwin_Bolne_Resume.pdf'
const RESUME_FILENAME = 'Ashwin_Bolne_Resume.pdf'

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
      className="relative flex scroll-mt-16 items-center overflow-hidden py-10 md:py-14 lg:min-h-[min(calc(100dvh-4rem),700px)] lg:py-16"
    >
      {/* Subtle masked technical grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75"
      />

      <div className="container-shell relative grid w-full items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-10">
        <StaggerGroup
          immediate
          className="order-2 space-y-5 lg:order-1 lg:col-span-6 lg:pr-4"
        >
          <StaggerItem className="space-y-3 text-center lg:text-left">
            <h1 className="text-[clamp(2.25rem,3vw+1rem,3.375rem)] leading-[1.06] font-semibold tracking-tight text-ink-primary">
              {PROFILE.name}
            </h1>
            <p className="font-display text-[clamp(1.0625rem,0.5vw+0.875rem,1.375rem)] leading-snug font-medium text-gradient-accent">
              {PROFILE.title}
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto max-w-[52ch] text-center text-[0.9375rem] leading-[1.7] font-normal text-ink-secondary md:text-[1rem] lg:mx-0 lg:text-left">
              {PROFILE.summary}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-col items-center gap-3 pt-1 lg:items-start">
              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <m.a
                  href="#projects"
                  {...buttonMotion}
                  className="group inline-flex items-center gap-1.5 rounded-md bg-accent-emerald px-4 py-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-[#f4f8f6] shadow-glow-blue transition-colors duration-200 hover:bg-accent-emerald-bright hover:text-ink-inverse"
                >
                  <span>Explore Projects</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </m.a>
                <m.a
                  href={RESUME_URL}
                  download={RESUME_FILENAME}
                  {...buttonMotion}
                  className="group inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-surface px-4 py-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-ink-primary transition-colors duration-200 hover:border-edge-accent hover:bg-surface-elevated"
                >
                  <Download
                    className="h-3.5 w-3.5 text-accent-emerald-bright transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Download Resume</span>
                </m.a>
              </div>
              <m.a
                href="#contact"
                {...buttonMotion}
                className="inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-surface px-4 py-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-ink-primary transition-colors duration-200 hover:border-edge-strong hover:bg-surface-elevated"
              >
                <Mail
                  className="h-3.5 w-3.5 text-ink-secondary"
                  aria-hidden="true"
                />
                <span>Get in Touch</span>
              </m.a>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <CyberHeroEnvironment />
        </div>
      </div>
    </section>
  )
}