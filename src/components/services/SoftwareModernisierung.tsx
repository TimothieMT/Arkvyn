import ServicePage from './ServicePage'

export default function SoftwareModernisierung() {
  return (
    <ServicePage
      metaTitle="Software-Modernisierung: Legacy-Code ablösen | Arkvyn"
      metaDescription="Altsysteme schrittweise modernisieren statt neu schreiben: Migration von PHP-, jQuery- und Java-Anwendungen, Übernahme verwaister Projekte. Deutschlandweit."
      canonical="https://arkvyn.de/software-modernisierung"
      eyebrow="Software-Modernisierung"
      h1={<>Software-Modernisierung: Altsysteme erneuern, <span className="text-soft">ohne den Betrieb zu stoppen</span></>}
      intro="Ihre Software läuft seit Jahren und trägt das Geschäft, aber jede Änderung wird teurer, und kaum jemand traut sich noch an den Code. Ich modernisiere gewachsene Anwendungen Schritt für Schritt und übernehme Projekte, deren ursprüngliche Entwickler nicht mehr da sind."
      serviceName="Software-Modernisierung & Legacy-Migration"
      serviceDescription="Modernisierung gewachsener Software: schrittweise Migration von PHP-, jQuery- und Java-Altsystemen auf einen wartbaren Stand, Umzug in die Cloud und Übernahme verwaister Projekte, ohne Unterbrechung des laufenden Betriebs. Aus Lübeck, deutschlandweit remote."
      priceText="Modernisierungsprojekte kalkuliere ich nach Aufwand ab 90 €/Std. Am Anfang steht in der Regel ein Audit zum Festpreis ab 900 €, das den Zustand bewertet und die Schritte in eine Reihenfolge bringt. Für klar abgegrenzte Etappen erstelle ich ein Festpreisangebot."
      relatedLinks={[
        { to: '/code-audit', label: 'Code-Audit & Review' },
        { to: '/backend-entwicklung', label: 'Backend & Datenarchitektur' },
        { to: '/devops-infrastruktur', label: 'DevOps & Infrastruktur' },
        { to: '/full-stack-entwicklung', label: 'Full-Stack-Entwicklung' },
      ]}
      sections={[
        {
          h2: 'Woran Sie erkennen, dass es Zeit wird',
          paragraphs: [
            'Altsysteme fallen selten von heute auf morgen aus. Sie werden langsam teurer. An diesen Anzeichen merken Sie, dass Abwarten inzwischen mehr kostet als Handeln:',
          ],
          bullets: [
            'Kleine Änderungen dauern Wochen, weil niemand die Nebenwirkungen überblickt',
            'Die eingesetzte Sprach- oder Framework-Version erhält keine Sicherheitsupdates mehr',
            'Das Wissen über das System steckt in einem einzigen Kopf oder ist schon verloren',
            'Neue Anforderungen wie Schnittstellen, mobile Nutzung oder KI lassen sich nicht anbinden',
            'Deployments laufen von Hand und gehen regelmäßig schief',
          ],
        },
        {
          h2: 'Schrittweise erneuern statt neu schreiben',
          paragraphs: [
            'Der komplette Neubau klingt verlockend und scheitert oft: Er dauert länger als geplant, das alte System muss parallel weiterlaufen, und am Ende fehlen Funktionen, die über Jahre still dazugekommen sind.',
            'Ich gehe deshalb in Etappen vor. Einzelne Teile des Systems werden herausgelöst und erneuert, während der Rest weiterarbeitet. Jede Etappe geht in Betrieb und bringt für sich einen Nutzen. So bleibt das Risiko klein, und Sie können nach jedem Schritt entscheiden, wie es weitergeht.',
          ],
          bullets: [
            'Bestandsaufnahme und automatisierte Tests als Sicherheitsnetz vor dem ersten Umbau',
            'Reihenfolge nach Nutzen und Risiko, nicht nach technischer Vorliebe',
            'Alte und neue Teile laufen nebeneinander, bis der alte Teil abgeschaltet werden kann',
            'Daten werden kontrolliert migriert, mit Abgleich und Rückweg',
          ],
        },
        {
          h2: 'Typische Modernisierungen',
          paragraphs: [
            'Nicht jedes System braucht denselben Eingriff. Häufig geht es um einen dieser Schritte oder eine Kombination daraus:',
          ],
          bullets: [
            'PHP- und Java-Anwendungen auf eine aktuelle, unterstützte Version bringen',
            'jQuery-Oberflächen durch ein React-Frontend mit TypeScript ersetzen',
            'Einen Monolithen an sinnvollen Stellen in getrennte Dienste mit sauberen Schnittstellen zerlegen',
            'Umzug vom eigenen Server in die Cloud oder auf containerbasiertes Hosting',
            'Automatisierte Tests und eine CI/CD-Pipeline nachrüsten',
            'Schnittstellen schaffen, damit Shop, Warenwirtschaft oder KI-Dienste angebunden werden können',
          ],
        },
        {
          h2: 'Verwaiste Projekte übernehmen',
          paragraphs: [
            'Die Agentur hat geschlossen, der Freelancer ist nicht mehr erreichbar, oder der einzige Entwickler hat das Unternehmen verlassen. Zurück bleibt Software, die läuft, aber die niemand mehr versteht.',
            'Ich arbeite mich in fremden Code ein, sichere zuerst den Betrieb und dokumentiere, was ich vorfinde. Danach ist das Projekt wieder handlungsfähig: Fehler lassen sich beheben, Funktionen ergänzen, und das Wissen liegt nicht mehr bei einer einzelnen Person.',
          ],
        },
        {
          h2: 'Erfahrung aus der Praxis',
          paragraphs: [
            'Für ein Software-Unternehmen der Logistikbranche habe ich ein gewachsenes Lagerverwaltungssystem auf Basis von Java und PHP weiterentwickelt: Anforderungen für den Cloud-Einsatz konzipiert, die Performance verbessert und die Deployments automatisiert, während Kunden das System täglich nutzten.',
            'Aus dieser Arbeit weiß ich, dass Modernisierung vor allem Sorgfalt verlangt. Die neue Technik ist dabei selten das Schwierige. Schwierig ist, im laufenden Betrieb umzubauen, ohne dass es jemand merkt.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Modernisieren oder neu entwickeln: Was ist besser?',
          a: 'In den meisten Fällen ist die schrittweise Modernisierung sicherer und günstiger, weil das bestehende System weiterläuft und jeder Schritt sofort Nutzen bringt. Ein Neubau lohnt sich, wenn die fachlichen Anforderungen sich grundlegend geändert haben oder die alte Technik gar nicht mehr betrieben werden kann. Ein Audit beantwortet diese Frage für Ihr System.',
        },
        {
          q: 'Können Sie ein Projekt ohne Dokumentation übernehmen?',
          a: 'Ja. Fehlende Dokumentation ist bei Altsystemen der Normalfall. Ich lese den Code, sichere den laufenden Betrieb ab und halte fest, wie das System aufgebaut ist. Diese Dokumentation gehört danach Ihnen.',
        },
        {
          q: 'Muss die Anwendung während der Modernisierung abgeschaltet werden?',
          a: 'Nein. Alte und neue Teile laufen nebeneinander, und die Umstellung erfolgt in kleinen Schritten. Kurze Wartungsfenster für einzelne Umschaltungen plane ich mit Ihnen außerhalb der Hauptnutzungszeiten.',
        },
        {
          q: 'Mit welchen Technologien haben Sie Erfahrung?',
          a: 'Auf der Seite der Altsysteme vor allem mit PHP, Java und jQuery-Oberflächen. Als Zielplattform setze ich je nach Fall auf React und TypeScript im Frontend, Node.js, Java, Go oder Python im Backend sowie Docker und automatisierte Deployments.',
        },
        {
          q: 'Wie fange ich am besten an?',
          a: 'Mit einem Audit zum Festpreis ab 900 €. Es zeigt den Zustand des Systems, die größten Risiken und eine sinnvolle Reihenfolge der Schritte. Danach entscheiden Sie, ob und in welchem Tempo modernisiert wird.',
        },
      ]}
    />
  )
}
