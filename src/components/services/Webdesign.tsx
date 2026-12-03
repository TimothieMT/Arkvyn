import ServicePage from './ServicePage'

export default function Webdesign() {
  return (
    <ServicePage
      metaTitle="Webdesign Lübeck: individuelle Websites vom Entwickler | Arkvyn"
      metaDescription="Webdesign vom Entwickler: individuelle Websites mit React und TypeScript statt Baukasten. Schnell, responsiv, mit SEO-Grundlagen. Remote oder vor Ort in Lübeck."
      canonical="https://arkvyn.de/webdesign"
      eyebrow="Webdesign & Webentwicklung"
      h1={<>Webdesign aus Lübeck, das <span className="text-soft">verkauft</span>, nicht nur gut aussieht</>}
      intro="Eine Website ist Ihr wichtigster Vertriebsmitarbeiter: rund um die Uhr erreichbar, deutschlandweit sichtbar. Von Lübeck aus entwickle ich individuelle Websites mit moderner Technik, handgeschrieben statt aus dem Baukasten, mit Fokus auf Ladezeit, Suchmaschinen und Nutzerführung."
      serviceName="Webdesign & Webentwicklung"
      serviceDescription="Individuelles Webdesign und Webentwicklung mit React und TypeScript: responsive Websites mit schnellen Ladezeiten und SEO-Grundlagen für Unternehmen in Lübeck, Hamburg, Kiel und ganz Deutschland."
      priceText="Eine professionelle Landingpage gibt es ab 1.200 € zum Festpreis, eine vollwertige Business-Website ab 2.800 €. Individuelle Webanwendungen kalkuliere ich transparent nach Aufwand ab 90 €/Std."
      relatedLinks={[
        { to: '/homepage-erstellen-lassen', label: 'Homepage erstellen lassen' },
        { to: '/ki-integration', label: 'KI-Integration & LLM-Entwicklung' },
      ]}
      sections={[
        {
          h2: 'Was professionelles Webdesign heute leisten muss',
          paragraphs: [
            'Gutes Webdesign ist mehr als eine hübsche Oberfläche. Ihre Website muss auf dem Smartphone genauso überzeugen wie auf dem Desktop, in unter zwei Sekunden laden und Besucher ohne Umwege zur Kontaktaufnahme führen. Sie muss auch von Google verstanden werden, sonst findet sie niemand.',
            'Deshalb denke ich Design und Technik zusammen: Jede Website wird auf gute Core Web Vitals, verständliche Bedienung und barrierearme Nutzung ausgerichtet. Saubere SEO-Grundlagen, von der Überschriftenstruktur über strukturierte Daten bis zur Sitemap, gehören ebenfalls dazu.',
          ],
          bullets: [
            'Responsives Design, optimiert für Smartphone, Tablet und Desktop',
            'Auf schnelle Ladezeiten und gute Core Web Vitals ausgerichtet',
            'SEO-Grundlagen: Meta-Tags, strukturierte Daten, saubere Semantik',
            'Barrierearme Umsetzung mit Tastaturbedienung und Screenreader-Unterstützung',
            'DSGVO-bewusste Umsetzung, Hosting in Deutschland möglich',
          ],
        },
        {
          h2: 'Individuell entwickelt statt Baukasten',
          paragraphs: [
            'Baukasten-Systeme und Massen-Templates sind schnell eingerichtet, stoßen aber genauso schnell an Grenzen: träge Ladezeiten durch überflüssigen Code, austauschbare Optik und laufende Gebühren für eine Website, die Ihnen nie ganz gehört.',
            'Ich entwickle Ihre Website von Hand mit React und TypeScript, denselben Technologien, mit denen auch große Plattformen gebaut werden. Das Ergebnis: Sie erhalten den vollständigen Quellcode, die Seite lädt schnell, lässt sich beliebig erweitern und wächst mit Ihrem Unternehmen mit: vom Onepager bis zur Webanwendung mit eigenem Backend.',
          ],
        },
        {
          h2: 'Erfahrung aus Agentur- und Produktentwicklung',
          paragraphs: [
            'Mein Handwerk habe ich nicht nur in eigenen Projekten gelernt: Als Entwickler einer der großen Full-Service-Internetagenturen im deutschsprachigen Raum (über 750 Kunden aus Online-Marketing und E-Commerce) habe ich Frontends nach Design-Vorgaben umgesetzt, API-Schnittstellen zu Drittsystemen angebunden und eigene Softwarelösungen entwickelt.',
            'Dazu kommt Produkterfahrung aus der Logistik-Software und aktuelle Projektarbeit im KI-Umfeld. Ihr Vorteil: Ihre Website ist bei mir technisch in denselben Händen wie ein Softwareprodukt.',
          ],
        },
        {
          h2: 'So läuft Ihr Webdesign-Projekt ab',
          paragraphs: [
            'Der Ablauf ist bewusst schlank und funktioniert vollständig remote, deutschlandweit. Auf Wunsch treffe ich Sie persönlich in Lübeck, Hamburg oder Kiel.',
          ],
          bullets: [
            'Kostenloses Erstgespräch: Ziele, Zielgruppe und Umfang klären',
            'Konzept & Struktur: Seitenaufbau, Inhalte und Design-Richtung',
            'Design & Entwicklung: Umsetzung mit Zwischenständen zum Mitreden',
            'Feedback & Revisionen: je nach Paket zwei bis drei Runden inklusive',
            'Launch & Übergabe: Deployment, Einweisung und Quellcode-Übergabe',
          ],
        },
      ]}
    />
  )
}
