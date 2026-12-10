import ServicePage from './ServicePage'

export default function CodeAudit() {
  return (
    <ServicePage
      metaTitle="Code-Audit & Code-Review zum Festpreis | Arkvyn"
      metaDescription="Code-Audit vom Senior-Entwickler: Architektur, Performance und Sicherheit geprüft, mit Bericht und priorisierter Maßnahmenliste. Festpreis ab 900 €."
      canonical="https://arkvyn.de/code-audit"
      eyebrow="Code-Audit & Review"
      h1={<>Code-Audit: ein unabhängiger Blick auf <span className="text-soft">Code, Performance und Sicherheit</span></>}
      intro="Sie haben eine Anwendung geerbt, zweifeln an der Arbeit eines Dienstleisters oder wollen vor einer größeren Investition wissen, worauf Sie bauen. Ich prüfe Ihre Software von außen. Sie bekommen einen schriftlichen Bericht, in dem steht, was zuerst angegangen werden sollte, und das zum Festpreis."
      serviceName="Code-Audit & Code-Review"
      serviceDescription="Unabhängiges Code-Audit für Websites und Webanwendungen: Code- und Architektur-Review, Performance- und SEO-Check, Sicherheitscheck und technische Due Diligence, jeweils mit schriftlichem Bericht und priorisierter Maßnahmenliste. Aus Lübeck, deutschlandweit remote."
      priceText="Ein Audit für eine Website oder eine überschaubare Anwendung gibt es zum Festpreis ab 900 €. Für größere Systeme, mehrere Dienste oder eine technische Due Diligence nenne ich nach einem kurzen Blick auf den Umfang einen festen Preis. Die Umsetzung der Maßnahmen ist getrennt buchbar ab 90 €/Std."
      relatedLinks={[
        { to: '/software-modernisierung', label: 'Software-Modernisierung' },
        { to: '/cto-auf-zeit', label: 'CTO auf Zeit' },
        { to: '/it-beratung', label: 'IT-Beratung' },
        { to: '/website-wartung', label: 'Website-Wartung & Betreuung' },
      ]}
      sections={[
        {
          h2: 'Wann sich ein Audit lohnt',
          paragraphs: [
            'Ein Audit lohnt sich immer dann, wenn eine Entscheidung ansteht und niemand im Haus den Zustand der Software unabhängig einschätzen kann. Am Ende steht eine Bestandsaufnahme, in der jeder Befund mit einer Fundstelle belegt ist.',
          ],
          bullets: [
            'Sie übernehmen ein Projekt von einer Agentur oder einem früheren Entwickler',
            'Die Anwendung ist langsam, fehleranfällig oder jede Änderung dauert zu lange',
            'Vor einem Relaunch wollen Sie wissen, was bleiben kann und was neu muss',
            'Ein Dienstleister liefert, und Sie möchten eine zweite Meinung zur Qualität',
            'Vor einer Beteiligung oder Übernahme soll die Technik bewertet werden',
          ],
        },
        {
          h2: 'Vier Prüfungen, einzeln oder kombiniert',
          paragraphs: [
            'Je nach Frage prüfe ich einen Bereich gezielt oder das ganze System. Was sinnvoll ist, klären wir im Erstgespräch, bevor ein Preis feststeht.',
          ],
          bullets: [
            'Code- und Architektur-Review: Struktur, Wartbarkeit, Tests, Abhängigkeiten und technische Schulden',
            'Performance- und SEO-Check: Ladezeiten, Core Web Vitals, Indexierbarkeit und strukturierte Daten',
            'Sicherheitscheck: Konfiguration, Authentifizierung, veraltete Pakete und der Umgang mit Zugangsdaten',
            'Technische Due Diligence: Bewertung von Code, Betrieb und Risiken für Investoren oder Käufer',
          ],
        },
        {
          h2: 'Was Sie am Ende in der Hand haben',
          paragraphs: [
            'Sie bekommen einen schriftlichen Bericht, den auch jemand ohne technischen Hintergrund versteht. Jeder Befund ist eingeordnet: was er im Alltag bedeutet, wie dringend er ist und wie viel Aufwand die Behebung ungefähr kostet.',
            'In einem Abschlussgespräch gehen wir den Bericht durch. Danach können Sie die Maßnahmen selbst umsetzen, an Ihren bisherigen Dienstleister geben oder mich damit beauftragen. Der Bericht gehört Ihnen und ist an keine Folgeleistung gebunden.',
          ],
          bullets: [
            'Zusammenfassung für die Geschäftsführung auf einer Seite',
            'Befunde mit Fundstelle, Auswirkung und Dringlichkeit',
            'Priorisierte Maßnahmenliste mit grober Aufwandsschätzung',
            'Abschlussgespräch mit Zeit für Rückfragen',
          ],
        },
        {
          h2: 'Grenzen eines Audits',
          paragraphs: [
            'Der Sicherheitscheck ist ein Review von Code und Konfiguration, kein Penetrationstest und keine Zertifizierung. Wenn Ihre Branche einen formalen Nachweis verlangt, sage ich Ihnen das und nenne die passende Art von Prüfung.',
            'Ein Audit bewertet außerdem nur die Software. Über die Menschen, die sie geschrieben haben, urteile ich nicht. Probleme benenne ich sachlich und so, dass Ihr Team oder Ihr Dienstleister damit weiterarbeiten kann.',
          ],
        },
        {
          h2: 'Ablauf',
          paragraphs: [],
          bullets: [
            'Erstgespräch: Welche Frage soll das Audit beantworten?',
            'Zugang: Lesezugriff auf Repository und, wo nötig, auf eine Testumgebung',
            'Prüfung: in der Regel wenige Tage, je nach Größe des Systems',
            'Bericht und Abschlussgespräch, auf Wunsch gemeinsam mit Ihrem Team',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Was kostet ein Code-Audit?',
          a: 'Ein Audit für eine Website oder eine überschaubare Anwendung gibt es zum Festpreis ab 900 €. Bei größeren Systemen hängt der Preis von Umfang und Fragestellung ab. Sie erhalten vorab ein festes Angebot, keine offene Stundenabrechnung.',
        },
        {
          q: 'Brauchen Sie Zugriff auf unseren Quellcode?',
          a: 'Für ein Code- und Architektur-Review ja, in der Regel als Lesezugriff auf das Repository. Ein Performance- und SEO-Check einer öffentlichen Website geht auch ohne. Auf Wunsch unterschreibe ich vorher eine Vertraulichkeitsvereinbarung.',
        },
        {
          q: 'Ist das Audit ein Penetrationstest?',
          a: 'Nein. Der Sicherheitscheck prüft Code, Konfiguration und Abhängigkeiten auf bekannte Schwächen. Ein Penetrationstest ist eine eigene Leistung spezialisierter Anbieter. Der Check zeigt Ihnen aber, welche Lücken Sie vorher schließen sollten.',
        },
        {
          q: 'Setzen Sie die Empfehlungen auch um?',
          a: 'Auf Wunsch ja, das ist aber getrennt buchbar. Der Bericht ist so geschrieben, dass auch Ihr eigenes Team oder ein anderer Dienstleister die Maßnahmen umsetzen kann.',
        },
        {
          q: 'Was ist eine technische Due Diligence?',
          a: 'Dabei bewerte ich vor einer Beteiligung oder Übernahme, wie tragfähig die Software eines Unternehmens ist: Qualität des Codes, Abhängigkeit von einzelnen Personen, Betriebsrisiken und der Aufwand, der in den nächsten Jahren zu erwarten ist.',
        },
      ]}
    />
  )
}
