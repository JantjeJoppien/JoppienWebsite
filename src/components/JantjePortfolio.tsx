import type { MouseEvent } from 'react'
import portrait from '../assets/Jantje-Portfolio-Casual.webp'
import { getPortfolioPath, type SectionKey } from '../siteRouting'
import './maximilian-portfolio.css'
import './jantje-portfolio.css'

const navigation = [
  ['about', 'Über mich'],
  ['projects', 'Projekte'],
  ['contact', 'Kontakt'],
] as const

type Props = {
  dark: boolean
  toggleDark: () => void
  section: SectionKey
  navigateToSection: (section: SectionKey) => void
}

function Icon({ name }: { name: 'sun' | 'moon' | 'arrow' | 'external' | 'mail' }) {
  const shape = {
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" /></>,
    moon: <path d="M20.8 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z" />,
    arrow: <path d="M4.5 12h14m-5.5-6 6 6-6 6" />,
    external: <path d="M6 18 18 6M8 6h10v10" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.3 6 8.7 7 8.7-7" /></>,
  }
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shape[name]}</svg>
}

export default function JantjePortfolio({ dark, toggleDark, section, navigateToSection }: Props) {
  function go(event: MouseEvent<HTMLAnchorElement>, next: SectionKey) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigateToSection(next)
  }

  return (
    <div className="maxi-page jantje-page" data-theme={dark ? 'dark' : 'light'}>
      <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
      <header className="maxi-header">
        <nav className="maxi-shell maxi-nav" aria-label="Portfolio-Navigation">
          <a className="maxi-wordmark" href="/" aria-label="Zur gemeinsamen Joppien-Startseite"><span>Joppien<span>.</span></span></a>
          <div className="maxi-nav-links">
            {navigation.map(([key, title]) => (
              <a key={key} href={getPortfolioPath('jantje', key)} onClick={(event) => go(event, key)} aria-current={section === key ? 'location' : undefined}>{title}</a>
            ))}
          </div>
          <button type="button" className="maxi-theme" onClick={toggleDark} aria-label={dark ? 'Helles Design einschalten' : 'Dunkles Design einschalten'}>
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="maxi-shell maxi-hero maxi-site-hero jantje-hero" aria-labelledby="jantje-title">
          <div>
            <p className="maxi-kicker"><span className="maxi-pip" /> PERSÖNLICHE SEITE</p>
            <h1 id="jantje-title">Jantje<br />Joppien<span>.</span></h1>
            <p className="maxi-lead">Ich arbeite bei METRO.digital in Düsseldorf. Hier findest du meinen beruflichen Hintergrund und unser gemeinsames Webprojekt.</p>
            <div className="maxi-actions">
              <a className="maxi-button maxi-button--primary" href={getPortfolioPath('jantje', 'about')} onClick={(event) => go(event, 'about')}>Über mich <Icon name="arrow" /></a>
              <a className="maxi-button maxi-button--text" href={getPortfolioPath('jantje', 'contact')} onClick={(event) => go(event, 'contact')}>Kontakt <Icon name="external" /></a>
            </div>
          </div>
          <figure className="maxi-portrait jantje-portrait">
            <div className="maxi-portrait-inner">
              <img src={portrait} width="1086" height="1448" alt="Porträt von Jantje Joppien" fetchPriority="high" />
            </div>
            <figcaption><span>JANTJE JOPPIEN</span><span>PORTRÄT</span></figcaption>
          </figure>
        </section>

        <section id="about" className="maxi-shell maxi-section" aria-labelledby="jantje-about-title">
          <div className="maxi-section-head maxi-about-intro">
            <div><p className="maxi-kicker maxi-index">01 / PROFIL</p><h2 id="jantje-about-title">Über mich<span>.</span></h2></div>
          </div>
          <div className="maxi-about-columns">
            <div className="maxi-career">
              <h3 className="maxi-panel-heading">Beruf &amp; Studium</h3>
              <article className="maxi-current">
                <p className="maxi-kicker maxi-index">BERUFSERFAHRUNG &middot; SEIT 2019</p>
                <h4>Tech Lead im Android-Team</h4>
                <p className="maxi-lead">METRO.digital, Düsseldorf</p>
              </article>
              <article className="maxi-current">
                <p className="maxi-kicker maxi-index">STUDIUM · 2019 BIS 2023</p>
                <h4>FOM Hochschule</h4>
                <p className="maxi-lead">Bachelor of Science &middot; Computer Science</p>
              </article>
            </div>
            <div className="maxi-skills">
              <h3 className="maxi-panel-heading">Sprachen</h3>
              <dl className="maxi-stack">
                <div><dt>Deutsch</dt><dd>Muttersprachliches Niveau</dd></div>
                <div><dt>Englisch</dt><dd>Verhandlungssicher</dd></div>
              </dl>
              <a className="maxi-project-link" href="https://www.linkedin.com/in/jantje-joppien-663356213/" target="_blank" rel="noopener noreferrer">Profil auf LinkedIn ansehen <Icon name="external" /></a>
            </div>
          </div>
        </section>

        <section id="projects" className="maxi-shell maxi-section" aria-labelledby="jantje-projects-title">
          <div className="maxi-section-head">
            <div><p className="maxi-kicker maxi-index">02 / WEB</p><h2 id="jantje-projects-title">Projekte<span>.</span></h2></div>
          </div>
          <article className="maxi-project jantje-project">
            <div className="jantje-project-mark" aria-hidden="true">J<span>.</span></div>
            <div className="maxi-project-body">
              <p className="maxi-kicker">GEMEINSAME WEBSITE</p>
              <h3>Joppien.dev</h3>
              <p className="maxi-project-description">Unsere gemeinsame Startseite und zwei persönliche Profile unter einer Adresse.</p>
              <a className="maxi-project-link" href="https://github.com/JantjeJoppien/JoppienWebsite" target="_blank" rel="noopener noreferrer">Code auf GitHub ansehen <Icon name="external" /></a>
            </div>
          </article>
        </section>

        <section id="contact" className="maxi-shell maxi-section" aria-labelledby="jantje-contact-title">
          <div className="maxi-contact">
            <div><p className="maxi-kicker maxi-index">03 / KONTAKT</p><h2 id="jantje-contact-title">Sag Hallo<span>.</span></h2><p>Du erreichst mich per E-Mail oder auf LinkedIn.</p></div>
            <div className="maxi-contact-actions">
              <a className="maxi-button maxi-button--primary" href="mailto:jantje@joppien.dev"><Icon name="mail" /> E-Mail schreiben</a>
              <div>
                <a href="https://github.com/JantjeJoppien" target="_blank" rel="noopener noreferrer">GitHub <Icon name="external" /></a>
                <a href="https://www.linkedin.com/in/jantje-joppien-663356213/" target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="external" /></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="maxi-shell maxi-footer">
        <a href="/" aria-label="Zur gemeinsamen Joppien-Startseite">← Joppien.dev</a>
        <nav aria-label="Rechtliches"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="/cookies">Cookies</a></nav>
      </footer>
    </div>
  )
}
