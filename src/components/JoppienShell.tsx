import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { getRoutePath, legalSlugs, type AppRoute, type LegalSlug } from '../siteRouting'
import './joppien-home.css'

const profiles = [{ id: 'jantje', name: 'Jantje' }, { id: 'maximilian', name: 'Maximilian' }] as const
const legalLabels: Record<LegalSlug, string> = { impressum: 'Impressum', datenschutz: 'Datenschutz', cookies: 'Cookies' }

type LinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'onClick'> & {
  to: AppRoute
  navigate: (route: AppRoute) => void
}

export function JoppienLink({ to, navigate, ...props }: LinkProps) {
  return <a {...props} href={getRoutePath(to)} onClick={(event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }} />
}

type ShellProps = {
  dark: boolean
  toggleDark: () => void
  navigate: (route: AppRoute) => void
  activeLegal?: LegalSlug
  children: ReactNode
}

export default function JoppienShell({ dark, toggleDark, navigate, activeLegal, children }: ShellProps) {
  return (
    <div className={activeLegal ? 'maxi-page joppien-home joppien-legal' : 'maxi-page joppien-home'} data-theme={dark ? 'dark' : 'light'}>
      <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
      <header className="maxi-header">
        <nav className="maxi-shell maxi-nav" aria-label="Hauptnavigation">
          <JoppienLink className="maxi-wordmark" to={{ kind: 'home' }} navigate={navigate} aria-label="Joppien – Startseite"><span>Joppien<span>.</span></span></JoppienLink>
          <div className="maxi-nav-links">
            {profiles.map(({ id, name }) => <JoppienLink key={id} to={{ kind: 'portfolio', portfolio: id, section: 'home' }} navigate={navigate}>{name}</JoppienLink>)}
          </div>
          <button type="button" className="maxi-theme" onClick={toggleDark} aria-label={dark ? 'Helles Design einschalten' : 'Dunkles Design einschalten'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" /></> : <path d="M20.8 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z" />}
            </svg>
          </button>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="maxi-shell maxi-footer">
        <JoppienLink to={{ kind: 'home' }} navigate={navigate} aria-label="Joppien – Startseite">Joppien.dev</JoppienLink>
        <nav aria-label="Rechtliches">{legalSlugs.map((page) => (
          <JoppienLink key={page} to={{ kind: 'legal', page }} navigate={navigate} aria-current={page === activeLegal ? 'page' : undefined}>{legalLabels[page]}</JoppienLink>
        ))}</nav>
      </footer>
    </div>
  )
}
