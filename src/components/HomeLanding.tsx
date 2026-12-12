import { useEffect, useState, type MouseEvent } from "react"
import { getPortfolioPath, type PortfolioSlug } from "../siteRouting.ts"
import maxiPortrait from "../assets/Maximilian.webp"
import jantjePortrait from "../assets/Jantje-Portfolio-Casual.webp"
import happy from "../assets/Happy-Startseite.webp"
import luna from "../assets/Luna-Startseite.webp"
import odin from "../assets/Odin-Startseite.webp"
import "./joppien-home.css"

const profiles = [
  { id: 'jantje', name: 'Jantje', text: 'Über mich, meine Interessen und die Projekte, an denen ich arbeite.' },
  { id: 'maximilian', name: 'Maximilian', text: 'Frontend, Schnittstellen und eigene Web- und Android-Projekte.' },
] as const
const dogs = [
  { name: 'Luna', image: luna, text: 'Hat ihren eigenen Kopf und schafft es trotzdem immer wieder, alle für sich zu gewinnen.' },
  { name: 'Odin', image: odin, text: 'Der Ruhepol. Aufmerksam, gelassen und immer mit einem Auge dabei.' },
  { name: 'Happy', image: happy, text: 'Immer gut drauf und bereit für Action. Hauptsache, es gibt etwas zu erleben.' },
]
const berlinDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' })
function daysMarried() {
  const civilToday = berlinDate.format(new Date())
  return Math.max(0, Math.round((Date.parse(civilToday) - Date.UTC(2025, 4, 5)) / 86_400_000))
}

export default function HomeLanding({ dark, toggleDark, navigateToPortfolio }: {
  dark: boolean
  toggleDark: () => void
  navigateToPortfolio: (portfolio: PortfolioSlug) => void
}) {
  const [days, setDays] = useState(daysMarried)

  useEffect(() => {
    const interval = window.setInterval(() => setDays(daysMarried()), 60_000)
    return () => window.clearInterval(interval)
  }, [])

  function go(event: MouseEvent<HTMLAnchorElement>, id: PortfolioSlug) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigateToPortfolio(id)
  }

  return (
    <div className="maxi-page joppien-home" data-theme={dark ? 'dark' : 'light'}>
      <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
      <header className="maxi-header">
        <nav className="maxi-shell maxi-nav" aria-label="Hauptnavigation">
          <a className="maxi-wordmark" href="/" aria-label="Joppien – Startseite"><span>Joppien<span>.</span></span></a>
          <div className="maxi-nav-links">
            {profiles.map(({ id, name }) => <a key={id} href={getPortfolioPath(id, 'home')} onClick={(event) => go(event, id)}>{name}</a>)}
          </div>
          <button type="button" className="maxi-theme" onClick={toggleDark} aria-label={dark ? 'Helles Design einschalten' : 'Dunkles Design einschalten'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" /></> : <path d="M20.8 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z" />}
            </svg>
          </button>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="maxi-shell maxi-hero joppien-home-hero" aria-labelledby="joppien-home-title">
          <div>
            <p className="maxi-kicker"><span className="maxi-pip" /> JOPPIEN.DEV</p>
            <h1 id="joppien-home-title">Zwei Menschen.<br />Drei Hunde<span>.</span></h1>
            <p className="maxi-lead">Wir sind Jantje und Maximilian. Hier findest du unsere Portfolios, eigene Projekte und die drei Hunde, die bei uns den Ton angeben.</p>
            <div className="maxi-actions"><a className="maxi-button maxi-button--primary" href="#profile">Profile ansehen <span aria-hidden="true">↓</span></a></div>
          </div>
          <figure className="maxi-portrait joppien-home-photo">
            <div className="joppien-duo">
              <div className="joppien-duo__portrait joppien-duo__portrait--maxi">
                <img src={maxiPortrait} alt="Porträt von Maxi" width="1122" height="1402" fetchPriority="high" />
              </div>
              <div className="joppien-duo__portrait joppien-duo__portrait--jantje">
                <img src={jantjePortrait} alt="Porträt von Jantje" width="1086" height="1448" fetchPriority="high" />
              </div>
            </div>
            <figcaption className="joppien-home-count">
              <span className="joppien-home-number">{days.toLocaleString('de-DE')}</span>
              <span className="joppien-home-count-label"><strong>Tage verheiratet</strong><time dateTime="2025-05-05">Seit dem 5. Mai 2025</time></span>
            </figcaption>
          </figure>
        </section>

        <section id="profile" className="maxi-shell maxi-section" aria-labelledby="joppien-profiles-title">
          <div className="maxi-section-head"><div><p className="maxi-kicker maxi-index">01 / PORTFOLIOS</p><h2 id="joppien-profiles-title">Unsere Profile<span>.</span></h2></div></div>
          <div className="joppien-profile-grid">
            {profiles.map(({ id, name, text }) => (
              <a key={id} href={getPortfolioPath(id, 'home')} onClick={(event) => go(event, id)}
                className={'joppien-profile-card joppien-profile-card--' + id}>
                <span className="maxi-kicker">PERSÖNLICHES PROFIL</span><h3>{name}</h3><p>{text}</p>
                <span className="joppien-profile-link">Zum Profil <span aria-hidden="true">→</span></span>
              </a>
            ))}
          </div>
        </section>

        <section id="familie" className="maxi-shell maxi-section" aria-labelledby="joppien-dogs-title">
          <div className="maxi-section-head"><div><p className="maxi-kicker maxi-index">02 / FAMILIE</p><h2 id="joppien-dogs-title">Das Rudel<span>.</span></h2></div></div>
          <div className="joppien-dog-grid">
            {dogs.map((dog) => <article className="joppien-dog-card" key={dog.name}>
              <img src={dog.image} alt={dog.name} width="1200" height="800" loading="lazy" decoding="async" />
              <div><h3>{dog.name}</h3><p>{dog.text}</p></div>
            </article>)}
          </div>
        </section>
      </main>
      <footer className="maxi-shell maxi-footer">
        <a href="/" aria-label="Joppien – Startseite">Joppien.dev</a>
        <nav aria-label="Rechtliches"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="/cookies">Cookies</a></nav>
      </footer>
    </div>
  )
}
