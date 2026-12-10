import { Link } from 'react-router-dom'
import Section from './ui/Section'

const packages = [
  {
    name: 'Landingpage',
    price: 'ab 1.200 €',
    unit: 'Festpreis',
    desc: 'Eine einzelne Seite für Ihr Angebot. Passt gut für Selbstständige, Start-ups und Produktlaunches.',
    features: ['Eine responsive Seite', 'Kontaktformular', 'Mobile-optimiert', 'SEO-Grundlagen', '2 Revisionsrunden'],
  },
  {
    name: 'Business-Website',
    price: 'ab 2.800 €',
    unit: 'Festpreis',
    badge: 'Beliebt',
    desc: 'Unternehmenswebsite mit mehreren Seiten und einem CMS, damit Sie Inhalte selbst pflegen können.',
    features: ['3-5 responsive Seiten', 'CMS-Anbindung', 'SEO-Grundlagen', 'Kontaktformular', 'Für Webanalyse vorbereitet', '3 Revisionsrunden'],
  },
  {
    name: 'Wartung & Betreuung',
    price: 'ab 89 €',
    unit: 'pro Monat',
    desc: 'Laufende Pflege Ihrer Website oder Webanwendung, auch wenn ich sie nicht gebaut habe.',
    features: ['Updates & Sicherheitspatches', 'Backups', 'Monitoring', 'Kleine Änderungen inklusive'],
  },
  {
    name: 'Code- & Website-Audit',
    price: 'ab 900 €',
    unit: 'Festpreis',
    desc: 'Ich prüfe Code, Performance, Sicherheit oder Barrierefreiheit. Sie bekommen einen schriftlichen Bericht und eine Maßnahmenliste, sortiert nach Dringlichkeit.',
  },
  {
    name: 'Individuelle Projekte & Beratung',
    price: 'ab 90 €',
    unit: 'pro Stunde',
    desc: 'Webanwendungen, MVPs, Backends, Integrationen, die Modernisierung von Altsystemen und IT-Beratung. Für größere Vorhaben bekommen Sie vorab ein Angebot.',
  },
  {
    name: 'KI- & LLM-Projekte',
    price: 'ab 110 €',
    unit: 'pro Stunde',
    desc: 'Sprachmodelle in bestehende Anwendungen einbauen, Abläufe automatisieren und Daten aus Dokumenten auslesen.',
  },
  {
    name: 'KI-Coaching & Seminare',
    price: 'ab 110 €',
    unit: 'pro Stunde',
    desc: 'Coaching für Softwareunternehmen, CTO auf Zeit und Begleitung bei Entwickler-Personal und passenden Bewerbern. Seminare zu KI-gestütztem Arbeiten kalkuliere ich nach Format.',
  },
]

export default function Preise() {
  return (
    <Section id="preise" surface="light" aria-labelledby="preise-heading">
      <div className="split">
        <header className="split__side">
          <p className="eyebrow" data-reveal="fade">Preise &amp; Pakete</p>
          <h2 id="preise-heading" data-reveal="blur">Website erstellen lassen zum Festpreis</h2>
          <p className="split__lead" data-reveal="fade">
            Für Websites, Wartung und Audits gibt es feste Pakete. Was es kostet, wissen Sie vor dem Start.
          </p>
        </header>

        <div className="split__main">
          <div data-reveal="lift">
            <table className="price-table">
              <caption className="sr-only">Preise und Pakete in Euro</caption>
              <thead>
                <tr>
                  <th scope="col">Leistung</th>
                  <th scope="col" className="price-table__price">Preis</th>
                </tr>
              </thead>
              <tbody>
                {packages.map(pkg => (
                  <tr key={pkg.name}>
                    <th scope="row">
                      <span className="price-table__name">
                        {pkg.name}
                        {pkg.badge ? <span className="badge">{pkg.badge}</span> : null}
                      </span>
                      <p>{pkg.desc}</p>
                      {pkg.features ? (
                        <ul className="tag-list" aria-label={`Enthalten in ${pkg.name}`}>
                          {pkg.features.map(f => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      ) : null}
                    </th>
                    <td className="price-table__price">
                      {pkg.price}
                      <span>{pkg.unit}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="footnote">
            * In den Website-Paketen nicht enthalten: Texte, Bilder und Hosting. Änderungen nach Abnahme
            berechne ich separat oder über das Paket{' '}
            <Link to="/website-wartung" className="text-link">Wartung &amp; Betreuung</Link>.
          </p>
          <p className="footnote">
            Alle Preise sind Endpreise. Als Kleinunternehmer nach § 19 UStG berechne ich keine Umsatzsteuer.
          </p>

          <div className="btn-row price-actions">
            <a href="#kontakt" className="btn btn--primary">Kostenloses Erstgespräch</a>
            <a href="#kontakt" className="btn btn--ghost">Angebot anfragen</a>
          </div>
        </div>
      </div>
    </Section>
  )
}
