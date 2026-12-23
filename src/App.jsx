import { Suspense, lazy, useEffect } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import AboutSection from './components/sections/AboutSection'
import ContactSection from './components/sections/ContactSection'
import ExperienceSection from './components/sections/ExperienceSection'
import HeroSection from './components/sections/HeroSection'
import ProjectsSection from './components/sections/ProjectsSection'
import SkillsSection from './components/sections/SkillsSection'
import { useRoute } from './hooks/useRoute'

const InsightsPage = lazy(() => import('./components/pages/InsightsPage'))
const InsightArticlePage = lazy(
  () => import('./components/pages/InsightArticlePage'),
)

function App() {
  const { route, navigate } = useRoute()
  // Touch-device tap-to-lift support across all portfolio cards without
  // altering desktop hover behaviour. Tapping another card moves the active state.
  useEffect(() => {
    let activeCard = null
    const touchMedia = window.matchMedia?.('(hover: none), (pointer: coarse)')

    const clearActive = () => {
      if (activeCard) {
        activeCard.removeAttribute('data-card-active')
        activeCard = null
      }
    }

    const handlePointerDown = (event) => {
      const isTouchInteraction =
        event.pointerType === 'touch' ||
        event.pointerType === 'pen' ||
        Boolean(touchMedia?.matches)
      if (!isTouchInteraction) return

      const card = event.target?.closest?.('.surface-card')
      if (!card) {
        clearActive()
        return
      }
      if (card === activeCard) return
      clearActive()
      card.setAttribute('data-card-active', 'true')
      activeCard = card
    }

    document.addEventListener('pointerdown', handlePointerDown, { passive: true })
    return () => {
      clearActive()
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="flex min-h-dvh flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:border focus:border-edge-accent focus:bg-surface-elevated focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-primary focus:shadow-elevated"
          >
            Skip to main content
          </a>

          <Navbar currentRoute={route} onNavigate={navigate} />

          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {route.name === 'insights' ? (
              <Suspense
                fallback={
                  <div className="container-shell py-20 text-sm text-ink-muted">
                    Loading insights...
                  </div>
                }
              >
                <InsightsPage onNavigate={navigate} />
              </Suspense>
            ) : route.name === 'article' ? (
              <Suspense
                fallback={
                  <div className="container-shell py-20 text-sm text-ink-muted">
                    Loading article...
                  </div>
                }
              >
                <InsightArticlePage slug={route.slug} onNavigate={navigate} />
              </Suspense>
            ) : (
              <>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <ExperienceSection />
                <ContactSection />
              </>
            )}
          </main>

          <Footer currentRoute={route} onNavigate={navigate} />
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}

export default App
