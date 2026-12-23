import { useState } from 'react'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import { PROFILE } from '../../data/profile'
import { MOTION_DURATION, MOTION_EASE, getInteractiveMotion } from '../../lib/motion'
import HeroTerminal from '../hero/HeroTerminal'
import { StaggerGroup, StaggerItem } from '../ui/Reveal'

const RESUME_URL = '/documents/resume/Ashwin_Bolne_Resume.pdf'
const RESUME_FILENAME = 'Ashwin_Bolne_Resume.pdf'

/**
 * Holographic cybersecurity Hero preserving identity, role, summary,
 * and CTAs alongside the interactive Linux terminal with subtle 3D depth.
 */
export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const buttonMotion = getInteractiveMotion(prefersReducedMotion, -1)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: Number((-y * 5).toFixed(2)),
      rotateY: Number((x * 6).toFixed(2)),
    })
  }

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  return (
    <section
      id="hero"
      className="relative flex scroll-mt-16 items-center overflow-hidden bg-canvas py-12 md:py-16 lg:min-h-[min(calc(100dvh-4rem),700px)] lg:py-16"
    >
      {/* Layered holographic ambient lighting */}
      <div
        aria-hidden="true"
        className="holo-ambient pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(46% 62% at 72% 48%, rgba(16, 185, 129, 0.14), transparent 68%), radial-gradient(36% 48% at 82% 28%, rgba(34, 211, 238, 0.09), transparent 70%), radial-gradient(38% 52% at 18% 52%, rgba(20, 184, 166, 0.08), transparent 72%)',
        }}
      />

      {/* Subtle 3D perspective horizon grid anchored at lower edge */}
      <div
        aria-hidden="true"
        className="holo-perspective-grid pointer-events-none absolute inset-x-[-10%] bottom-0 h-[52%] opacity-65"
      />

      {/* Ultra-delicate scan lines */}
      <div
        aria-hidden="true"
        className="holo-scanlines pointer-events-none absolute inset-0"
      />

      {/* Smooth bottom blend into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-canvas to-transparent"
      />

      <div className="container-shell relative z-10 grid w-full items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
        <StaggerGroup immediate className="order-1 space-y-6 lg:col-span-5">
          <StaggerItem className="space-y-3.5 text-center lg:text-left">
            <h1 className="text-[clamp(2.625rem,3.6vw+1rem,4.125rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink-primary drop-shadow-[0_0_24px_rgba(52,211,153,0.12)]">
              {PROFILE.name}
            </h1>
            <p className="font-display text-[clamp(1.0625rem,0.45vw+0.9rem,1.25rem)] leading-snug font-medium tracking-[-0.01em] text-gradient-accent">
              {PROFILE.title}
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="mx-auto max-w-[44ch] text-center text-[0.9375rem] leading-[1.72] font-normal text-ink-secondary md:text-[1rem] lg:mx-0 lg:text-left">
              {PROFILE.summary}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-col items-center gap-3 pt-1 lg:items-start">
              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <m.a
                  href="#projects"
                  {...buttonMotion}
                  className="group inline-flex items-center gap-1.5 rounded-md border border-accent-emerald-bright/40 bg-accent-emerald/90 px-4 py-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-[#f4f8f6] shadow-[0_0_24px_-6px_rgba(16,185,129,0.55)] backdrop-blur-sm transition-colors duration-200 hover:bg-accent-emerald-bright hover:text-ink-inverse"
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
                  className="group inline-flex items-center gap-1.5 rounded-md border border-edge-accent/35 bg-surface px-4 py-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-ink-primary backdrop-blur-md transition-colors duration-200 hover:border-accent-cyan/50 hover:bg-surface-elevated"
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
                className="inline-flex items-center gap-1.5 rounded-md border border-edge-default bg-surface px-4 py-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-ink-primary backdrop-blur-md transition-colors duration-200 hover:border-edge-accent/60 hover:bg-surface-elevated"
              >
                <Mail
                  className="h-3.5 w-3.5 text-accent-teal-bright"
                  aria-hidden="true"
                />
                <span>Get in Touch</span>
              </m.a>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: MOTION_DURATION.slow,
            ease: MOTION_EASE,
            delay: prefersReducedMotion ? 0 : 0.1,
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative z-10 order-2 lg:col-span-7"
          style={{ perspective: '1200px' }}
        >
          <div
            className="transition-transform duration-200 ease-out"
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  }
            }
          >
            <HeroTerminal />
          </div>
        </m.div>
      </div>
    </section>
  )
}