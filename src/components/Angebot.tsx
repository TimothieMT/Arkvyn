import { Link } from 'react-router-dom'
import Section from './ui/Section'

type Tone = 'card' | 'primary' | 'secondary' | 'subtle' | 'ink'

const services: { num: string; title: string; desc: string; to: string; tone: Tone }[] = [
  {
    num: '01',
    title: 'Webdesign & Webentwicklung',
    desc: 'Websites, die zu Ihrem Angebot passen. Das kann eine einzelne Landingpage sein oder eine größere Webanwendung.',
    to: '/webdesign',
    tone: 'card',
  },
  {
    num: '02',
    title: 'Full-Stack-Entwicklung',
    desc: 'Webanwendungen mit React, TypeScript und Node.js. Frontend, API und Backend baue ich dabei selbst.',
    to: '/full-stack-entwicklung',
    tone: 'primary',
  },
  {
    num: '03',
    title: 'Backend & Datenarchitektur',
    desc: 'Backends mit Java, Go, Python oder Node.js, dazu Datenbanken und Datenpipelines.',
    to: '/backend-entwicklung',
    tone: 'secondary',
  },
  {
    num: '04',
    title: 'KI & Automatisierung',
    desc: 'Ich baue Sprachmodelle in bestehende Anwendungen ein und automatisiere Abläufe, etwa das Auslesen von Dokumenten oder das Zuordnen von Anfragen.',
    to: '/ki-integration',
    tone: 'subtle',
  },
  {
    num: '05',
    title: 'API-Integration',
    desc: 'Ich verbinde Ihre Systeme, zum Beispiel Shopify, Weclapp, Billbee, Keycloak, Mailjet oder Google.',
    to: '/api-integration',
    tone: 'secondary',
  },
  {
    num: '06',
    title: 'DevOps & Infrastruktur',
    desc: 'Deployment und Hosting mit Docker, Kubernetes, Hetzner und Cloudflare. Dazu gehören CI/CD-Pipelines, Monitoring, Backups und hochverfügbare Setups über mehrere Server.',
    to: '/devops-infrastruktur',
    tone: 'subtle',
  },
  {
    num: '07',
    title: 'IT-Beratung',
    desc: 'Ich helfe bei technischen Entscheidungen, etwa bei der Wahl der Technologie oder der Frage, ob Sie kaufen oder selbst bauen.',
    to: '/it-beratung',
    tone: 'card',
  },
  {
    num: '08',
    title: 'KI-Beratung, Coaching & Seminare',
    desc: 'Für Softwareunternehmen: Coaching zu KI und LLMs, Seminare fürs Team und Hilfe bei Personalfragen und der Suche nach passenden Entwicklern.',
    to: '/ki-beratung',
    tone: 'primary',
  },
]

// Zweite Reihe: Leistungen rund um bestehende Software. Bewusst als schlanke Liste
// statt weiterer Karten, damit das Raster oben nicht überladen wirkt.
const moreServices: { title: string; desc: string; to: string }[] = [
  {
    title: 'Website-Wartung & Betreuung',
    desc: 'Updates, Backups und Monitoring im Monatspaket, dazu schnelle Hilfe im Notfall.',
    to: '/website-wartung',
  },
  {
    title: 'Code-Audit & Review',
    desc: 'Code, Performance und Sicherheit geprüft, mit Bericht und Maßnahmenliste zum Festpreis.',
    to: '/code-audit',
  },
  {
    title: 'Software-Modernisierung',
    desc: 'Altsysteme schrittweise erneuern und verwaiste Projekte übernehmen.',
    to: '/software-modernisierung',
  },
  {
    title: 'Barrierefreie Website',
    desc: 'BFSG-Check nach WCAG 2.1 und die Umsetzung der Korrekturen im Code.',
    to: '/barrierefreie-website',
  },
  {
    title: 'MVP-Entwicklung',
    desc: 'Vom Konzept zum ersten nutzbaren Produkt in wenigen Wochen.',
    to: '/mvp-entwicklung',
  },
  {
    title: 'CTO auf Zeit',
    desc: 'Technische Leitung an festen Tagen im Monat, inklusive Mentoring für Ihr Team.',
    to: '/cto-auf-zeit',
  },
]

export default function Angebot() {
  return (
    <Section id="angebot" surface="grey" aria-labelledby="angebot-heading">
      <header className="section-head">
        <p className="eyebrow" data-reveal="fade">Leistungen</p>
        <h2 id="angebot-heading" data-reveal="blur">
          Webentwicklung, Apps &amp; KI: was ich für Sie entwickle
        </h2>
        <p className="section-head__lead" data-reveal="fade">
          Sie erzählen mir, was Sie vorhaben. Dann überlegen wir zusammen, was davon sinnvoll ist und wie ich es umsetze.
        </p>
      </header>

      <ul className="service-grid">
        {services.map(service => (
          <li key={service.num} className={`service-card service-card--${service.tone}`} data-reveal="lift">
            <span className="service-card__num">{service.num}</span>
            <div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <Link to={service.to} className="service-card__link">
                Mehr erfahren<span className="sr-only"> über {service.title}</span>
                <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </li>
        ))}
        <li className="service-more" data-reveal="lift">
          <h3>Außerdem: prüfen, betreuen, begleiten</h3>
          <ul className="service-more__list">
            {moreServices.map(service => (
              <li key={service.to}>
                <Link to={service.to}>
                  {service.title}
                  <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <p>{service.desc}</p>
              </li>
            ))}
          </ul>
        </li>
        <li className="service-card service-card--ink service-card--wide" data-reveal="lift">
          <span className="service-card__num">09</span>
          <div>
            <h3>Etwas anderes im Kopf?</h3>
            <p>Schreiben Sie mir, worum es geht. Das Erstgespräch kostet nichts, und danach wissen wir beide, ob ich der Richtige dafür bin.</p>
            <a href="#kontakt" className="service-card__link">
              Erstgespräch anfragen
              <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </li>
      </ul>
    </Section>
  )
}
