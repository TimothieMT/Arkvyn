import Section from './ui/Section'

// Anonymisierte Referenzen aus Festanstellungen, bewusst ohne Firmennamen
const referenzen = [
  {
    branche: 'IT-Beratung · Hamburg',
    zeitraum: 'seit 2026',
    title: 'KI-Chat-App von der Architektur bis zum MVP',
    desc: 'Für ein Hamburger IT-Beratungsunternehmen entwickle ich als Senior Developer eine KI-Chat-App für iOS und Android. Die Antworten kommen aus einer eigenen Wissensbasis, die aus Videos und Dokumenten aufgebaut wird. Ich habe die Architektur entworfen, die Kernfunktionen gebaut und kümmere mich um Betrieb, Code-Reviews und Qualitätssicherung. Das MVP ist live.',
    stack: ['AI/LLM', 'RAG', 'React Native', 'TypeScript'],
  },
  {
    branche: 'Logistik-Software',
    zeitraum: '2025 bis 2026',
    title: 'Cloudbasiertes Lagerverwaltungssystem',
    desc: 'Für ein Software-Unternehmen der Logistikbranche habe ich ein cloudbasiertes Lagerverwaltungssystem weiterentwickelt. Dazu gehörten neue Anforderungen für den Cloud-Einsatz, bessere Performance, Erweiterungen für einzelne Kunden und automatisierte Deployments.',
    stack: ['Java', 'PHP', 'Cloud', 'CI/CD'],
  },
  {
    branche: 'Online-Marketing & E-Commerce',
    zeitraum: '2023 bis 2024',
    title: 'Softwarelösungen für eine Full-Service-Internetagentur',
    desc: 'Bei einer der großen Internetagenturen im deutschsprachigen Raum (über 200 Mitarbeiter, mehr als 750 Kunden) habe ich eigene Softwarelösungen entwickelt. Ich habe Frontends nach Designvorlagen umgesetzt, Schnittstellen zu Drittsystemen gebaut und Crawler und Scraper programmiert.',
    stack: ['JavaScript', 'Frontend', 'PHP', 'REST-APIs'],
  },
  {
    branche: 'Freie Projekte · Arkvyn',
    zeitraum: 'seit 2020',
    title: 'Websites, Webanwendungen und Automatisierung',
    desc: 'Neben den Festanstellungen setze ich eigene und freie Projekte um. Das sind Websites und Webanwendungen für kleine Unternehmen und Selbstständige, Automatisierungen für wiederkehrende Abläufe und eigene Tools und Produkte. Heute läuft das alles unter dem Namen Arkvyn.',
    stack: ['React', 'TypeScript', 'Node.js', 'Automatisierung'],
  },
]

export default function Referenzen() {
  return (
    <Section id="referenzen" surface="deep" aria-labelledby="referenzen-heading">
      <header className="section-head">
        <p className="eyebrow" data-reveal="fade">Referenzen</p>
        <h2 id="referenzen-heading" data-reveal="blur">Projekterfahrung aus der Praxis</h2>
        <p className="section-head__lead" data-reveal="fade">
          Ausgewählte Projekte aus Festanstellungen und freier Arbeit.
          Die Unternehmen nenne ich aus Vertraulichkeitsgründen nicht.
        </p>
      </header>

      <ul className="project-grid">
        {referenzen.map(ref => (
          <li key={ref.title} className="project" data-reveal="lift">
            <p className="project__meta">
              <span>{ref.branche}</span>
              <span>{ref.zeitraum}</span>
            </p>
            <h3>{ref.title}</h3>
            <p>{ref.desc}</p>
            <ul className="tag-list" aria-label="Technologien">
              {ref.stack.map(tech => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
