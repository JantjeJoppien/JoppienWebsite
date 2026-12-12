import { useEffect, useState } from "react"
import type { AppRoute } from "../siteRouting.ts"
import JoppienShell, { JoppienLink } from "./JoppienShell.tsx"
import pairPhoto from "../assets/Paarbild-Startseite.webp"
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

export default function HomeLanding({ dark, toggleDark, navigate }: {
  dark: boolean
  toggleDark: () => void
  navigate: (route: AppRoute) => void
}) {
  const [days, setDays] = useState(daysMarried)

  useEffect(() => {
    const interval = window.setInterval(() => setDays(daysMarried()), 60_000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <JoppienShell dark={dark} toggleDark={toggleDark} navigate={navigate}>
        <section className="maxi-shell maxi-hero maxi-site-hero joppien-home-hero" aria-labelledby="joppien-home-title">
          <div>
            <p className="maxi-kicker"><span className="maxi-pip" /> JOPPIEN.DEV</p>
            <h1 id="joppien-home-title">Zwei Menschen.<br />Drei Hunde<span>.</span></h1>
            <p className="maxi-lead">Wir sind Jantje und Maximilian. Hier findest du unsere Portfolios, eigene Projekte und die drei Hunde, die bei uns den Ton angeben.</p>
            <div className="maxi-actions"><a className="maxi-button maxi-button--primary" href="#profile">Profile ansehen <span aria-hidden="true">↓</span></a></div>
          </div>
          <figure className="maxi-portrait joppien-home-photo">
            <div className="maxi-portrait-inner">
              <img className="joppien-pair-photo" src={pairPhoto} alt="Jantje und Maxi als Paar vor einem fliederfarbenen Hintergrund" width="1254" height="1254" fetchPriority="high" />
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
              <JoppienLink key={id} to={{ kind: 'portfolio', portfolio: id, section: 'home' }} navigate={navigate}
                className={'joppien-profile-card joppien-profile-card--' + id}>
                <span className="maxi-kicker">PERSÖNLICHES PROFIL</span><h3>{name}</h3><p>{text}</p>
                <span className="joppien-profile-link">Zum Profil <span aria-hidden="true">→</span></span>
              </JoppienLink>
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
    </JoppienShell>
  )
}
