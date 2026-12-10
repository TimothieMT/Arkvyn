import ServicePage from './ServicePage'

export default function BackendEntwicklung() {
  return (
    <ServicePage
      metaTitle="Backend-Entwicklung & Datenarchitektur | Arkvyn"
      metaDescription="Robuste Backends mit Java, Go und Node.js: Datenbankdesign, REST-APIs, ETL-Pipelines und skalierbare Architekturen. Deutschlandweit remote, vor Ort in Lübeck."
      canonical="https://arkvyn.de/backend-entwicklung"
      eyebrow="Backend & Datenarchitektur"
      h1={<>Backend-Entwicklung, die <span className="text-soft">skaliert</span>: von der API bis zur Datenbank</>}
      intro="Vom Backend sehen Ihre Nutzer nichts, aber sie merken sofort, wenn es langsam ist oder ausfällt. Ich entwickle Server-Anwendungen, Datenbankstrukturen und APIs. Wichtig ist mir dabei, dass das System schnell bleibt und sich auch in ein paar Jahren noch gut ändern lässt."
      serviceName="Backend-Entwicklung & Datenarchitektur"
      serviceDescription="Backend-Entwicklung mit Java, Go, Python und Node.js: REST-APIs, Datenbankdesign (PostgreSQL, MongoDB), ETL-Pipelines und skalierbare Architekturen für Unternehmen deutschlandweit."
      priceText="Backend-Projekte rechne ich nach Aufwand ab, ab 90 €/Std. Für einzelne, gut abgrenzbare Teile wie eine API oder ein Datenbankmodell mache ich Ihnen gern ein Festpreisangebot."
      relatedLinks={[
        { to: '/full-stack-entwicklung', label: 'Full-Stack-Entwicklung' },
        { to: '/api-integration', label: 'API-Integration' },
        { to: '/software-modernisierung', label: 'Software-Modernisierung' },
        { to: '/code-audit', label: 'Code-Audit & Review' },
      ]}
      sections={[
        {
          h2: 'Warum sich ein gutes Backend auszahlt',
          paragraphs: [
            'Ein schlecht entworfenes Backend fällt anfangs kaum auf. Teuer wird es mit jeder Erweiterung. Typisch sind Fehler im Datenmodell, fehlende Indizes, unnötige Datenbankabfragen oder ein Monolith, in dem jede Änderung zur Großbaustelle wird. Ich kenne diese Probleme aus eigenen Projekten und plane so, dass sie gar nicht erst entstehen.',
            'Beim Entwurf denke ich an den späteren Betrieb. Was passiert, wenn sich der Traffic verdreifacht oder ein Dienst ausfällt? Wie schnell findet sich ein neuer Entwickler im Code zurecht? Diese Fragen kläre ich lieber am Anfang als im Ernstfall.',
          ],
        },
        {
          h2: 'Leistungen im Backend-Bereich',
          paragraphs: [
            'Das übernehme ich im Backend:',
          ],
          bullets: [
            'REST-API-Design und -Entwicklung mit OpenAPI-Spezifikation',
            'Datenbankdesign und -modellierung (PostgreSQL, MongoDB, Redis)',
            'ETL-Pipelines und Datenimporte aus Drittsystemen',
            'Performance-Optimierung: Query-Analyse, Indizes, Caching-Strategien',
            'Authentifizierung und Autorisierung: JWT, OAuth2, Keycloak',
            'Asynchrone Verarbeitung mit Message Queues und Hintergrundprozessen',
          ],
        },
        {
          h2: 'Technologien und Sprachauswahl',
          paragraphs: [
            'Welche Sprache passt, hängt vom Anwendungsfall ab. Für APIs und Projekte, die sich schnell ändern, nehme ich am liebsten Node.js mit TypeScript oder Go. Beide sind schnell und bleiben überschaubar. In bestehenden Java-Systemen und bei größeren Unternehmensanwendungen arbeite ich mit Spring Boot.',
            'Als Datenbank nutze ich meistens PostgreSQL, weil es zuverlässig läuft und mit relationalen wie mit halbstrukturierten Daten gut zurechtkommt. MongoDB nehme ich, wenn ein flexibles Schema dem Projekt tatsächlich hilft. Für Caching und Sessions kommt Redis dazu.',
          ],
        },
        {
          h2: 'Backend-Erfahrung aus produktiven Systemen',
          paragraphs: [
            'Backends habe ich in drei sehr unterschiedlichen Umgebungen entwickelt: in einer großen Agentur mit über 750 Kunden, an einem cloudbasierten Logistiksystem mit umfangreichem Datenbankschema und als Senior Developer an einem KI-Produkt auf Basis von Sprachmodellen. Beim KI-Produkt bin ich von der Architektur bis zur Qualitätssicherung unter realer Last zuständig. Das Backend ist dort ein modularer Monolith mit PostgreSQL, Redis und einer Vektordatenbank.',
          ],
        },
      ]}
    />
  )
}
