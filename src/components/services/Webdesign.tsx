import ServicePage from './ServicePage'

export default function Webdesign() {
  return (
    <ServicePage
      metaTitle="Webdesign Lübeck: individuelle Websites vom Entwickler | Arkvyn"
      metaDescription="Webdesign vom Entwickler: individuelle Websites mit React und TypeScript statt Baukasten. Schnell, responsiv, mit SEO-Grundlagen. Remote oder vor Ort in Lübeck."
      canonical="https://arkvyn.de/webdesign"
      eyebrow="Webdesign & Webentwicklung"
      h1={<>Webdesign aus Lübeck für Websites, die <span className="text-soft">Anfragen bringen</span></>}
      intro="Über die Website entscheiden viele Kunden, ob sie sich überhaupt bei Ihnen melden. Ich entwickle Websites von Lübeck aus und schreibe den Code selbst, ohne Baukasten. Dabei achte ich besonders auf die Ladezeit, auf die Auffindbarkeit bei Google und darauf, dass Besucher schnell finden, was sie suchen."
      serviceName="Webdesign & Webentwicklung"
      serviceDescription="Individuelles Webdesign und Webentwicklung mit React und TypeScript: responsive Websites mit schnellen Ladezeiten und SEO-Grundlagen für Unternehmen in Lübeck, Hamburg, Kiel und ganz Deutschland."
      priceText="Eine Landingpage gibt es ab 1.200 € zum Festpreis, eine Business-Website mit mehreren Seiten ab 2.800 €. Webanwendungen rechne ich nach Aufwand ab, ab 90 €/Std."
      relatedLinks={[
        { to: '/homepage-erstellen-lassen', label: 'Homepage erstellen lassen' },
        { to: '/ki-integration', label: 'KI-Integration & LLM-Entwicklung' },
        { to: '/website-wartung', label: 'Website-Wartung & Betreuung' },
        { to: '/barrierefreie-website', label: 'Barrierefreie Website' },
      ]}
      sections={[
        {
          h2: 'Was gutes Webdesign leisten muss',
          paragraphs: [
            'Eine Website muss auf dem Smartphone genauso gut funktionieren wie am Desktop und in unter zwei Sekunden geladen sein. Besucher sollten ohne Suchen zum Kontakt kommen. Und Google muss die Seite verstehen, sonst findet sie niemand.',
            'Design und Technik plane ich deshalb zusammen. Ich achte auf gute Core Web Vitals, eine verständliche Bedienung und darauf, dass die Seite möglichst barrierearm ist. Die SEO-Grundlagen sind immer dabei, also Überschriftenstruktur, strukturierte Daten und Sitemap.',
          ],
          bullets: [
            'Responsives Design für Smartphone, Tablet und Desktop',
            'Schnelle Ladezeiten und gute Core Web Vitals',
            'SEO-Grundlagen wie Meta-Tags, strukturierte Daten und semantisches HTML',
            'Barrierearme Umsetzung mit Tastaturbedienung und Screenreader-Unterstützung',
            'DSGVO-bewusste Umsetzung, Hosting in Deutschland möglich',
          ],
        },
        {
          h2: 'Selbst entwickelt, ohne Baukasten',
          paragraphs: [
            'Baukästen und gekaufte Templates sind schnell eingerichtet. Die Nachteile zeigen sich später. Die Seiten laden träge, weil viel überflüssiger Code mitkommt, sie sehen aus wie viele andere, und Sie zahlen jeden Monat für eine Website, die Ihnen nie ganz gehört.',
            'Ich schreibe Ihre Website mit React und TypeScript, also mit der Technik, auf der auch große Plattformen laufen. Den vollständigen Quellcode bekommen Sie von mir. Die Seite lädt schnell und lässt sich später erweitern, etwa von einem Onepager zu einer Webanwendung mit eigenem Backend.',
          ],
        },
        {
          h2: 'Erfahrung aus Agentur- und Produktentwicklung',
          paragraphs: [
            'Gelernt habe ich das unter anderem bei einer der großen Full-Service-Internetagenturen im deutschsprachigen Raum, die über 750 Kunden aus Online-Marketing und E-Commerce betreut. Dort habe ich Frontends nach Designvorgaben umgesetzt, Schnittstellen zu Drittsystemen angebunden und eigene Software entwickelt.',
            'Danach kamen Logistik-Software und aktuell ein KI-Produkt dazu. Ihre Website behandle ich deshalb mit derselben Sorgfalt wie ein Softwareprodukt.',
          ],
        },
        {
          h2: 'So läuft Ihr Webdesign-Projekt ab',
          paragraphs: [
            'Der Ablauf ist kurz und funktioniert komplett remote, egal wo in Deutschland Sie sitzen. In Lübeck, Hamburg oder Kiel treffe ich Sie auch gern persönlich.',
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
