import ServicePage from './ServicePage'

export default function ItBeratung() {
  return (
    <ServicePage
      metaTitle="IT-Beratung Lübeck: Digitalisierung für Unternehmen | Arkvyn"
      metaDescription="IT-Beratung vom Entwickler: Technologieauswahl, Architektur, Digitalisierung und Make-or-Buy-Analysen. Konkrete Empfehlungen statt Buzzwords, aus Lübeck und deutschlandweit."
      canonical="https://arkvyn.de/it-beratung"
      eyebrow="IT-Beratung"
      h1={<>IT-Beratung von jemandem, der <span className="text-soft">selbst baut</span></>}
      intro="Viele IT-Berater empfehlen Lösungen, die sie selbst nie umgesetzt haben. Ich bin Entwickler aus Lübeck und arbeite seit über sechs Jahren in Agentur, Produktentwicklung und KI-Projekten. Wenn ich etwas empfehle, weiß ich deshalb, wie lange die Umsetzung dauert und was sie kostet."
      serviceName="IT-Beratung & Digitalisierungsstrategie"
      serviceDescription="IT-Beratung für Unternehmen: Technologieauswahl, Softwarearchitektur, Digitalisierungsstrategie und Make-or-Buy-Analyse: praxisnah, von einem Entwickler, der selbst umsetzt. Aus Lübeck, deutschlandweit."
      relatedLinks={[
        { to: '/full-stack-entwicklung', label: 'Full-Stack-Entwicklung' },
        { to: '/ki-integration', label: 'KI-Integration & Automatisierung' },
        { to: '/ki-beratung', label: 'KI-Beratung, Coaching & Seminare' },
        { to: '/cto-auf-zeit', label: 'CTO auf Zeit' },
        { to: '/code-audit', label: 'Code-Audit & Review' },
      ]}
      sections={[
        {
          h2: 'Beratung, die zur Umsetzung führt',
          paragraphs: [
            'Mit dem Satz „Sie brauchen eine Cloud-Strategie“ kann niemand etwas anfangen. Von mir hören Sie eher: „Für Ihren Fall empfehle ich X, weil Z, und die Migration würde in diesen drei Schritten ablaufen.“ Beratung hilft nur, wenn sie so konkret wird.',
            'Ich helfe Unternehmen bei technischen Entscheidungen, bevor Fehler teuer werden. Häufig sind das die falsche Technologie, eine Eigenentwicklung, die es nicht gebraucht hätte, zu groß geplante Infrastruktur oder Integrationen, deren Aufwand unterschätzt wurde.',
          ],
        },
        {
          h2: 'Typische Beratungsthemen',
          paragraphs: [],
          bullets: [
            'Make-or-Buy: Wann lohnt sich eine Eigenentwicklung, wann ist ein fertiges SaaS-Tool die bessere Wahl?',
            'Technologieauswahl: Welches Framework, welche Datenbank, welcher Cloud-Anbieter passt zu Ihren Anforderungen?',
            'Architekturreview: Wo sind die Schwachstellen Ihres bestehenden Systems, und wie behebt man sie pragmatisch?',
            'Digitalisierungsstrategie: Welche Prozesse lassen sich automatisieren, und welche sollten es besser nicht?',
            'KI-Readiness: Welche Ihrer Aufgaben eignen sich für KI-Unterstützung, was ist unrealistisch?',
            'Team- und Prozessberatung: Wie strukturiere ich ein kleines Entwicklungsteam, und welche Tools braucht es dafür?',
          ],
        },
        {
          h2: 'Beratung ohne Interessenkonflikt',
          paragraphs: [
            'Ich bin Freelancer und verdiene nichts daran, eine bestimmte Technologie oder einen bestimmten Anbieter zu empfehlen. Partnerschaften mit Herstellern habe ich keine. Was ich empfehle, richtet sich nach Ihren Anforderungen.',
            'Wenn ein fertiges Tool Ihr Problem am besten löst, sage ich das. Wenn eine Eigenentwicklung sinnvoller ist, sage ich das auch, und auf Wunsch setze ich sie gleich selbst um.',
          ],
        },
        {
          h2: 'Formate: von der Stunde bis zum laufenden Mandat',
          paragraphs: [
            'IT-Beratung muss nicht aufwendig sein. Oft reichen zwei Stunden Gespräch, um die wichtigsten Fragen zu klären. Für laufende Projekte können Sie auch ein festes Stundenkontingent pro Monat buchen und es für Fragen, Reviews oder anstehende Entscheidungen nutzen, wann immer Sie es brauchen.',
          ],
        },
      ]}
    />
  )
}
