import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import HomeLanding from "./components/HomeLanding.tsx";
import MaximilianPortfolio from "./components/MaximilianPortfolio.tsx";
import JantjePortfolio from "./components/JantjePortfolio.tsx";
import LegalPage from "./components/LegalPage.tsx";
import "./components/joppien-hero-alignment.css";
import { getRouteFromPath, getRoutePath, type AppRoute, type PortfolioSlug, type SectionKey } from "./siteRouting.ts";

export default function App() {
  const [dark, setDark] = useState(true)
  const [route, setRoute] = useState<AppRoute>(() => getRouteFromPath(window.location.pathname))
  const isFirstRouteSync = useRef(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (media.matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -8% 0px',
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [route])

  useEffect(() => {
    const handlePopState = () => setRoute(getRouteFromPath(window.location.pathname))
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (route.kind === 'portfolio') {
      document.title = route.portfolio === 'jantje' ? 'Jantje Joppien' : 'Maximilian Joppien'
      return
    }

    document.title = route.kind === 'legal' ? ({ impressum: 'Impressum', datenschutz: 'Datenschutzerklärung', cookies: 'Cookie-Hinweise' }[route.page] + ' | Joppien') : 'Joppien'
  }, [route])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = isFirstRouteSync.current || reduceMotion ? 'instant' : 'smooth'
    isFirstRouteSync.current = false

    const frame = window.requestAnimationFrame(() => {
      if (route.kind !== 'portfolio' || route.section === 'home') {
        window.scrollTo({ top: 0, behavior })
        return
      }

      document.getElementById(route.section)?.scrollIntoView({ behavior, block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [route])

  function navigateToRoute(nextRoute: AppRoute) {
    const nextPath = getRoutePath(nextRoute)

    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }

    setRoute(nextRoute)
  }

  function createSectionNavigator(portfolio: PortfolioSlug) {
    return (section: SectionKey) => {
      navigateToRoute({ kind: 'portfolio', portfolio, section })
    }
  }

  useLayoutEffect(() => {
    const header = document.querySelector('.maxi-header')
    const color = header ? getComputedStyle(header).backgroundColor : '#181f3b'
    document.documentElement.style.setProperty('--site-browser-color', color)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }, [route, dark])

  const activePortfolio = route.kind === 'portfolio' ? route.portfolio : 'maximilian'
  const navigateToSection = createSectionNavigator(activePortfolio)

  if (route.kind === 'portfolio' && route.portfolio === 'maximilian') {
    return <MaximilianPortfolio
      dark={dark}
      toggleDark={() => setDark((value) => !value)}
      section={route.section}
      navigateToSection={navigateToSection}
    />
  }

  if (route.kind === 'home') {
    return <HomeLanding dark={dark} toggleDark={() => setDark((value) => !value)} navigate={navigateToRoute} />
  }

  if (route.kind === 'portfolio') {
    return <JantjePortfolio
      dark={dark}
      toggleDark={() => setDark((value) => !value)}
      section={route.section}
      navigateToSection={navigateToSection}
    />
  }

  return <LegalPage dark={dark} toggleDark={() => setDark((value) => !value)} page={route.page} navigate={navigateToRoute} />
}
