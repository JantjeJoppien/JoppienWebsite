import type { MouseEvent } from 'react'
import portrait from '../assets/Maximilian.webp'
import { getPortfolioPath, type SectionKey } from '../siteRouting'
import './maximilian-portfolio.css'

const navigation = [
  ['projects', 'Projekte'],
  ['about', 'Über mich'],
  ['interests', 'Interessen'],
  ['contact', 'Kontakt'],
] as const

const projects = [
  {
    key: 'idea',
    type: 'Web-App',
    title: 'idea',
    description: 'Ein Ort für Ideen: anmelden, die eigene Übersicht öffnen und einzelne Einträge im Detail ansehen.',
    technologies: ['Laravel', 'PHP'],
    href: 'https://github.com/mvxsvchs/idea',
  },
  {
    key: 'quiz',
    type: 'Web-Spiel',
    title: 'QuizBuster',
    description: 'Kurze Wissensduelle im Browser. Das React-Frontend ist in TypeScript geschrieben und an eine FastAPI angebunden.',
    technologies: ['React', 'TypeScript', 'FastAPI'],
    href: 'https://github.com/mvxsvchs/QuizBuster',
  },
  {
    key: 'lumaka',
    type: 'Android-App',
    title: 'Lumaka – StickerQuest',
    description: 'Eine Sticker-Sammlung für Android, in der du deinen Fortschritt und neue Funde direkt siehst.',
    technologies: ['Kotlin', 'Android'],
    href: 'https://github.com/mvxsvchs/LumakaStickerQuest',
  },
] as const

type PortfolioProps = {
  dark: boolean
  toggleDark: () => void
  section: SectionKey
  navigateToSection: (section: SectionKey) => void
}

function Icon({ name }: { name: 'arrow' | 'external' | 'sun' | 'moon' | 'mail' | 'game' | 'ball' | 'flag' }) {
  const shape = {
    arrow: <><path d="M4.5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    external: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></>,
    moon: <path d="M20.8 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.3 6 8.7 7 8.7-7"/></>,
    game: <><path d="M7.5 7h9a4 4 0 0 1 4 3.5l.8 5a2.1 2.1 0 0 1-3.6 1.9l-2-2.1H8.3l-2 2.1a2.1 2.1 0 0 1-3.6-1.9l.8-5A4 4 0 0 1 7.5 7Z"/><path d="M8 9.7V14m-2.2-2.2h4.4m5.3-.1h.1m2.5 0h.1"/></>,
    ball: <><circle cx="12" cy="12" r="9"/><path d="m12 8 4 3-1.5 4.8h-5L8 11l4-3Zm0 0V3m4 8 4.8-1.5m-6.3 6.3 3 3.8m-8-3.8-3 3.8M8 11l-4.8-1.5"/></>,
    flag: <><path d="M4.5 21V4m0 1c6-4 9 4 15 0v10c-6 4-9-4-15 0m5-12v10m5-8v10m-10-5c6-4 9 4 15 0"/></>,
  }
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shape[name]}</svg>
}

function ProjectArt({ kind }: { kind: (typeof projects)[number]['key'] }) {
  if (kind === 'idea') {
    return <svg viewBox="0 0 400 216" role="presentation" aria-hidden="true">
      <path d="M0 174h400M40 0v216m320 0V0M0 41h400" stroke="#adf4e4" opacity=".14"/>
      <circle cx="202" cy="105" r="84" fill="none" stroke="#adf4e4" opacity=".24" strokeDasharray="3 7"/>
      <g transform="rotate(-10 163 108)">
        <rect x="104" y="58" width="119" height="91" rx="10" fill="#204340" stroke="#91dac6"/>
        <path d="M119 76h25m-25 13h78m-78 14h57m-57 14h67" stroke="#8bd0bf" strokeWidth="3" strokeLinecap="round" opacity=".5"/>
      </g>
      <g transform="rotate(10 228 119)">
        <rect x="176" y="75" width="116" height="91" rx="10" fill="#b9f1d8"/>
        <path d="M194 120h64m-64 12h50m-50 13h30" stroke="#285852" strokeWidth="3" strokeLinecap="round" opacity=".64"/>
        <path d="M205 86v19m-9-9.5h18" stroke="#285852" strokeWidth="2" strokeLinecap="round"/>
      </g>
      <path d="M317 48v20m-10-10h20M76 153v12m-6-6h12" stroke="#b9f1d8" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  }
  if (kind === 'quiz') {
    return <svg viewBox="0 0 400 216" role="presentation" aria-hidden="true">
      <path d="M26 162 122 67l118 118L364 62M37 180 128 90l112 112L363 81" fill="none" stroke="#a9c5ff" opacity=".20"/>
      <circle cx="206" cy="103" r="85" fill="none" stroke="#93b3ff" opacity=".35"/>
      <path d="M80 53v25m-12-12h24M313 144v24m-12-12h24" stroke="#9ab9ff" strokeWidth="2" strokeLinecap="round"/>
      <g transform="rotate(-12 196 104)">
        <rect x="142" y="45" width="108" height="122" rx="16" fill="#233966" stroke="#8dafef"/>
        <rect x="157" y="60" width="108" height="122" rx="16" fill="#a9c4ff"/>
        <path d="M194 99a17 17 0 1 1 24 15c-5 2-7 6-7 12" fill="none" stroke="#112751" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="211" cy="144" r="4.3" fill="#112751"/>
      </g>
    </svg>
  }
  return <svg viewBox="0 0 400 216" role="presentation" aria-hidden="true">
    <g fill="none" stroke="#fdd7b0" opacity=".18"><path d="M0 112h400"/><circle cx="199" cy="106" r="56"/><circle cx="199" cy="106" r="79"/><circle cx="199" cy="106" r="102"/></g>
    <g transform="rotate(-13 151 105)">
      <rect x="107" y="59" width="88" height="93" rx="19" fill="#855378" stroke="#f7bad9"/>
      <path d="M150 78l6 17 18 1-14 11 4 17-14-10-15 10 5-17-14-11 18-1Z" fill="#ffbada"/>
    </g>
    <g transform="rotate(12 241 110)">
      <rect x="194" y="63" width="94" height="98" rx="19" fill="#f3bd95"/>
      <circle cx="241" cy="112" r="25" fill="#553643"/>
      <path d="M227 112h29m-15-15v29" stroke="#ffd8a9" strokeWidth="3" strokeLinecap="round"/>
    </g>
    <path d="M84 128v13m-7-6.5h14m227-40v24m-12-12h24" stroke="#fbd9bb" strokeWidth="2" strokeLinecap="round"/>
  </svg>
}

export default function MaximilianPortfolio({ dark, toggleDark, section, navigateToSection }: PortfolioProps) {
  function go(event: MouseEvent<HTMLAnchorElement>, next: SectionKey) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigateToSection(next)
  }

  return (
    <div className="maxi-page maximilian-page" data-theme={dark ? 'dark' : 'light'}>
      <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
      <header className="maxi-header">
        <nav className="maxi-shell maxi-nav" aria-label="Portfolio-Navigation">
          <a className="maxi-wordmark" href="/" aria-label="Zur gemeinsamen Joppien-Startseite">
            <span>Joppien<span>.</span></span>
          </a>
          <div className="maxi-nav-links">
            {navigation.map(([key, title]) => (
              <a key={key} href={getPortfolioPath('maximilian', key)} onClick={(event) => go(event, key)} aria-current={section === key ? 'location' : undefined}>{title}</a>
            ))}
          </div>
          <button type="button" className="maxi-theme" onClick={toggleDark} aria-label={dark ? 'Helles Design einschalten' : 'Dunkles Design einschalten'} title={dark ? 'Helles Design' : 'Dunkles Design'}>
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="maxi-shell maxi-hero maxi-site-hero" aria-labelledby="maxi-title">
          <div className="maxi-hero-copy">
            <p className="maxi-kicker"><span className="maxi-pip" /> PORTFOLIO <span className="maxi-kicker-divider" /> ERKELENZ, DE</p>
            <h1 id="maxi-title">Maximilian<br />Joppien<span>.</span></h1>
            <p className="maxi-role">Technical Solutions Engineer</p>
            <p className="maxi-lead">Bei der consurio AG entwickle ich Frontends und Schnittstellen für Dialfire. Ich kläre Kundenanforderungen, setze sie um und helfe weiter, wenn es im Betrieb hakt.</p>
            <div className="maxi-actions">
              <a className="maxi-button maxi-button--primary" href={getPortfolioPath('maximilian', 'projects')} onClick={(event) => go(event, 'projects')}>Projekte ansehen <Icon name="arrow" /></a>
              <a className="maxi-button maxi-button--text" href={getPortfolioPath('maximilian', 'contact')} onClick={(event) => go(event, 'contact')}>Kontakt <Icon name="external" /></a>
            </div>
          </div>
          <figure className="maxi-portrait">
            <div className="maxi-portrait-inner">
              <img src={portrait} width="1122" height="1402" alt="Porträt von Maximilian Joppien" fetchPriority="high" />
            </div>
            <figcaption><span>MAXIMILIAN / MAXI</span><span>DE · NRW</span></figcaption>
          </figure>
        </section>

        <section id="projects" className="maxi-shell maxi-section" aria-labelledby="maxi-projects-title">
          <div className="maxi-section-head">
            <div><p className="maxi-kicker maxi-index">01 / AUSWAHL</p><h2 id="maxi-projects-title">Projekte<span>.</span></h2></div>
            <p>Vom ersten Entwurf zur App: drei Projekte aus Web, Backend und Android.</p>
          </div>
          <div className="maxi-projects">
            {projects.map((project, index) => (
              <article key={project.key} className={'maxi-project maxi-project--' + project.key}>
                <div className="maxi-project-art">
                  <span className="maxi-art-index" aria-hidden="true">0{index + 1}</span><ProjectArt kind={project.key} />
                </div>
                <div className="maxi-project-body">
                  <p className="maxi-kicker">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p className="maxi-project-description">{project.description}</p>
                  <ul className="maxi-tags" aria-label="Technologien">{project.technologies.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                  <a className="maxi-project-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' auf GitHub ansehen'}>Code ansehen <Icon name="external" /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="maxi-shell maxi-section" aria-labelledby="maxi-about-title">
          <div className="maxi-section-head maxi-about-intro">
            <div><p className="maxi-kicker maxi-index">02 / PROFIL</p><h2 id="maxi-about-title">Über mich<span>.</span></h2></div>
            <p>Ich bin Maxi, Fachinformatiker für Anwendungsentwicklung aus Erkelenz. In meiner Arbeit verbinde ich Softwareentwicklung mit Kundenkontakt: Ich kläre, was gebraucht wird, und entwickle daraus eine Lösung, die im Alltag funktioniert.</p>
          </div>
          <div className="maxi-about-columns">
            <div className="maxi-career">
              <h3 className="maxi-panel-heading">Beruf &amp; Ausbildung</h3>
              <article className="maxi-current" aria-labelledby="maxi-current-title">
                <p className="maxi-kicker maxi-index">AKTUELL · CONSURIO AG</p>
                <h4 id="maxi-current-title">Technical Solutions Engineer</h4>
                <ul>
                  <li><strong>Entwicklung:</strong> Ich passe die Dialfire-Oberfläche an Kundenwünsche an, entwickle Schnittstellen und verbinde Systeme im Contact Center.</li>
                  <li><strong>Kunden &amp; Support:</strong> Ich kläre Anforderungen direkt mit Kunden, gehe technischen Problemen auf den Grund und dokumentiere die Lösungen.</li>
                  <li><strong>Digitale Themen:</strong> Ich übernehme SEO und GEO und betreue Keeper für das Passwortmanagement.</li>
                </ul>
                <p className="maxi-outlook"><strong>Als Nächstes:</strong> Leadgenerierung und Auswertung mit Google Looker Studio.</p>
              </article>

              <article className="maxi-current" aria-labelledby="maxi-transact-title">
                <p className="maxi-kicker maxi-index">TRANSACT GMBH · AUG. 2023 BIS JAN. 2026</p>
                <h4 id="maxi-transact-title">Ausbildung zum Fachinformatiker für Anwendungsentwicklung</h4>
                <ul>
                  <li><strong>Abschlussprojekt:</strong> Mit <strong>neo-kpi</strong> habe ich eine Erweiterung für Qlik Sense entwickelt. Sie zeigt eine Kennzahl samt Vergleichswert und Abweichung und erlaubt es, bei Bedarf in die zugrunde liegenden Daten einzusteigen.</li>
                </ul>
              </article>
            </div>
            <div className="maxi-skills">
              <h3 className="maxi-panel-heading">Kenntnisse &amp; Werkzeuge</h3>
              <dl className="maxi-stack">
                <div><dt>Frontend &amp; Web</dt><dd>React · JavaScript · TypeScript · HTML5 · CSS</dd></div>
                <div><dt>Schnittstellen</dt><dd>REST APIs · API-Integration · Systemintegration · Prozessautomatisierung</dd></div>
                <div><dt>Beratung &amp; Support</dt><dd>Requirements Engineering · Technical Consulting · CRM · Troubleshooting · Dokumentation</dd></div>
                <div><dt>Contact Center</dt><dd>Dialfire · Contact-Center-Software · CTI</dd></div>
                <div><dt>Marketing &amp; Sicherheit</dt><dd>SEO · GEO · Digital Marketing · Keeper</dd></div>
                <div><dt>In Vorbereitung</dt><dd>Lead Generation · Data Analytics · BI · Google Looker Studio</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section id="interests" className="maxi-shell maxi-section" aria-labelledby="maxi-interests-title">
          <div className="maxi-section-head">
            <div><p className="maxi-kicker maxi-index">03 / ABSEITS VOM CODE</p><h2 id="maxi-interests-title">Interessen<span>.</span></h2></div>
          </div>
          <ul className="maxi-interests">
            <li><Icon name="game" /><div><strong>Gaming</strong><p>Gute Geschichten und Spielmechaniken, die mich neugierig machen.</p></div></li>
            <li><Icon name="ball" /><div><strong>Fußball</strong><p>HSV. Auch dann, wenn’s wehtut.</p></div></li>
            <li><Icon name="flag" /><div><strong>Formel 1</strong><p>Strategie, Technik und Lewis Hamilton.</p></div></li>
          </ul>
        </section>

        <section id="contact" className="maxi-shell maxi-section" aria-labelledby="maxi-contact-title">
          <div className="maxi-contact">
            <div><p className="maxi-kicker maxi-index">04 / KONTAKT</p><h2 id="maxi-contact-title">Sag Hallo<span>.</span></h2><p>Am einfachsten erreichst du mich per Mail.</p></div>
            <div className="maxi-contact-actions">
              <a className="maxi-button maxi-button--primary" href="mailto:maximilian@joppien.dev"><Icon name="mail" /> E-Mail schreiben</a>
              <div>
                <a href="https://github.com/mvxsvchs" target="_blank" rel="noopener noreferrer">GitHub <Icon name="external" /></a>
                <a href="https://www.linkedin.com/in/maximilian-joppien-5b784b287/" target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="external" /></a>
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
