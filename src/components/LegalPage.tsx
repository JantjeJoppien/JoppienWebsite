import { legalSlugs, type AppRoute, type LegalSlug } from '../siteRouting'
import JoppienShell, { JoppienLink } from './JoppienShell'
import './joppien-legal.css'

const legalContent: Record<LegalSlug, {
  title: string
  intro: string
  sections: Array<{ heading: string; paragraphs: string[] }>
}> = {
  impressum: {
    title: 'Impressum',
    intro: 'Hier finden Sie die offiziellen Kontakt- und Verantwortlichkeitsangaben zu joppien.dev als privatem Portfolio-Auftritt.',
    sections: [
      {
        heading: 'Angaben gemäß § 5 DDG',
        paragraphs: [
          'Maximilian Joppien',
          'E-Mail: familie@joppien.dev',
          'Telefon: +49 2431 9015179',
          'Eine ladungsfähige Anschrift wird zeitnah hinterlegt, sobald die finale private Adresse bestätigt ist.',
          'Privater Portfolio-Auftritt ohne Geschäftstätigkeit.',
        ],
      },
      {
        heading: 'Inhaltlich Verantwortliche',
        paragraphs: [
          'Sämtliche Inhalte verantwortet Maximilian Joppien.',
        ],
      },
      {
        heading: 'Register, Aufsicht, Berufsrecht',
        paragraphs: [
          'Es handelt sich um rein private Portfolio-Auftritte; eine Eintragung in ein Handels-, Partnerschafts- oder Vereinsregister findet nicht statt.',
          'Eine Genehmigung nach besonderen Berufsgesetzen oder eine zuständige Aufsichtsbehörde ist nicht erforderlich.',
        ],
      },
      {
        heading: 'Kontakt',
        paragraphs: [
          'Per E-Mail sind wir unter familie@joppien.dev erreichbar.',
          'Telefonisch erreichen Sie uns unter +49 2431 9015179.',
        ],
      },
      {
        heading: 'Digital Services Act / DSA',
        paragraphs: [
          'Nach aktueller Einschätzung handelt es sich bei diesem Portfolio nicht um einen vom DSA erfassten Vermittlungsdienst und daher besteht dort keine gesonderte Meldepflicht.',
        ],
      },
      {
        heading: 'Haftung für Inhalte',
        paragraphs: [
          'Die Inhalte wurden mit größtmöglicher Sorgfalt erstellt. Für Aktualität, Vollständigkeit oder Fehlerfreiheit wird jedoch keine Gewähr übernommen.',
          'Verweise auf externe Inhalte erfolgen nach besten Wissen, für deren Inhalte sind die jeweiligen Betreiber verantwortlich.',
        ],
      },
    ],
  },
  datenschutz: {
    title: 'Datenschutzerklärung',
    intro: 'Diese Erklärung beschreibt, wie personenbezogene Daten für den aktuellen Stand des Projekts verarbeitet werden.',
    sections: [
      {
        heading: 'Verantwortlicher',
        paragraphs: [
          'Verantwortlich für die Verarbeitung ist Maximilian Joppien.',
          'Kontakt: maximilian@joppien.dev',
          'Eine vollständige postalische Anschrift sollte vor einer Live-Schaltung ergänzt werden.',
        ],
      },
      {
        heading: 'Server-Logfiles',
        paragraphs: [
          'Beim Besuch der Website erhebt der Hosting-Anbieter standardmäßig Verbindungsdaten wie IP-Adresse, aufgerufene Seite, Datum/Uhrzeit, Referrer und User-Agent.',
          'Diese Daten werden nur zur technischen Sicherstellung und Abwehr von Angriffen gespeichert.',
        ],
      },
      {
        heading: 'Kontaktaufnahme',
        paragraphs: [
          'Bei einer Kontaktaufnahme per E-Mail werden die angegebenen Informationen zur Beantwortung der Anfrage verarbeitet.',
          'Grundlage ist unser berechtigtes Interesse an der Kommunikationsführung.',
        ],
      },
      {
        heading: 'Analyse & Tracking',
        paragraphs: [
          'Aktuell werden keine Analyse-, Marketing- oder Trackingdienste eingebunden.',
          'Sollten zukünftig solche Tools hinzukommen, wird diese Erklärung entsprechend erweitert.',
        ],
      },
      {
        heading: 'Ihre Rechte',
        paragraphs: [
          'Sie können Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung oder Widerspruch gegen bestimmte Verarbeitungen verlangen.',
          'Wenden Sie sich dazu bitte an maximilian@joppien.dev.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie-Hinweise',
    intro: 'Hinweise zum Einsatz von Cookies und ähnlichen Technologien.',
    sections: [
      {
        heading: 'Aktuelle Verwendung',
        paragraphs: [
          'Zum jetzigen Zeitpunkt werden keine eigenen Cookies zu Analyse-, Marketing- oder Personalisierungszwecken gesetzt.',
          'Auch der Dark-Mode oder die Navigation arbeiten ohne persistente Cookies.',
        ],
      },
      {
        heading: 'Technisch notwendige Mechanismen',
        paragraphs: [
          'Abhängig vom Hosting oder zukünftigen Integrationen können technische Cookies notwendig sein, damit Inhalte ausgeliefert werden.',
          'Entsprechende Mechanismen werden bei Bedarf ergänzt und dokumentiert.',
        ],
      },
      {
        heading: 'Kontakt',
        paragraphs: [
          'Fragen zum Thema Cookies richten Sie bitte an maximilian@joppien.dev.',
        ],
      },
    ],
  },
}

const pages: Record<LegalSlug, string> = { impressum: 'Impressum', datenschutz: 'Datenschutz', cookies: 'Cookies' }

export default function LegalPage({ dark, toggleDark, page, navigate }: {
  dark: boolean
  toggleDark: () => void
  page: LegalSlug
  navigate: (route: AppRoute) => void
}) {
  const content = legalContent[page]

  return (
    <JoppienShell dark={dark} toggleDark={toggleDark} navigate={navigate} activeLegal={page}>
      <article className="maxi-shell joppien-legal-article" aria-labelledby="joppien-legal-title">
        <header className="joppien-legal-heading">
          <p className="maxi-kicker maxi-index">JOPPIEN.DEV / RECHTLICHES</p>
          <h1 id="joppien-legal-title">{content.title}</h1>
          <p className="maxi-lead">{content.intro}</p>
          <nav className="joppien-legal-pages" aria-label="Rechtliche Seiten">
            {legalSlugs.map((slug) => <JoppienLink key={slug} to={{ kind: 'legal', page: slug }} navigate={navigate} aria-current={slug === page ? 'page' : undefined}>{pages[slug]}</JoppienLink>)}
          </nav>
        </header>
        <div className="joppien-legal-sections">
          {content.sections.map((section) => (
            <section key={section.heading} className="joppien-legal-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  {paragraph.split('\n').map((line, index, array) => (
                    <span key={index}>
                      {line}
                      {index < array.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </JoppienShell>
  )
}
