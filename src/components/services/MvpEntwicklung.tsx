import ServicePage from './ServicePage'

export default function MvpEntwicklung() {
  return (
    <ServicePage
      metaTitle="MVP entwickeln lassen: in Wochen zum ersten Produkt | Arkvyn"
      metaDescription="MVP-Entwicklung für Start-ups und Gründer: vom Konzept zum nutzbaren Produkt in wenigen Wochen, mit klarem Umfang und Festpreisangebot. Deutschlandweit."
      canonical="https://arkvyn.de/mvp-entwicklung"
      eyebrow="MVP-Entwicklung"
      h1={<>MVP entwickeln lassen: <span className="text-soft">erst beweisen, dann ausbauen</span></>}
      intro="Sie haben eine Produktidee und wollen wissen, ob sie trägt, bevor ein ganzes Jahresbudget darin steckt. Ich baue mit Ihnen ein MVP, also die kleinste Version Ihres Produkts, mit der echte Nutzer schon arbeiten können. Darauf bauen Sie später weiter, weggeworfen wird nichts."
      serviceName="MVP-Entwicklung für Start-ups"
      serviceDescription="Entwicklung von Minimum Viable Products für Start-ups und Gründer: Eingrenzung des Umfangs, Architektur, Umsetzung mit React, TypeScript und Node.js sowie Launch und Betrieb, mit Festpreisangebot nach klarem Scope. Aus Lübeck, deutschlandweit remote."
      priceText="Nach einem gemeinsamen Termin zum Umfang erhalten Sie ein Festpreisangebot für das MVP. Grundlage ist mein Stundensatz ab 90 €, für Produkte mit Sprachmodellen ab 110 €. Erweiterungen nach dem Launch rechne ich nach Aufwand oder in weiteren Festpreis-Etappen ab."
      relatedLinks={[
        { to: '/full-stack-entwicklung', label: 'Full-Stack-Entwicklung' },
        { to: '/cto-auf-zeit', label: 'CTO auf Zeit' },
        { to: '/ki-integration', label: 'KI-Integration & LLM' },
        { to: '/devops-infrastruktur', label: 'DevOps & Infrastruktur' },
      ]}
      sections={[
        {
          h2: 'Was ein MVP ist und was nicht',
          paragraphs: [
            'MVP steht für Minimum Viable Product: die kleinste Fassung eines Produkts, mit der sich die wichtigste Annahme prüfen lässt. Gemeint ist die eine Funktion, wegen der jemand das Produkt benutzen oder bezahlen würde, und noch nicht alles, was Sie geplant haben.',
            'Ein MVP ist kein Klickdummy und keine Demo für eine Präsentation. Es läuft, hat echte Nutzer und liefert Zahlen, auf deren Grundlage Sie entscheiden können. Genauso wenig ist es die fertige Plattform mit jedem Sonderfall.',
          ],
        },
        {
          h2: 'Den Umfang eingrenzen, bevor eine Zeile Code entsteht',
          paragraphs: [
            'Die meisten MVPs scheitern am Umfang. Aus drei Kernfunktionen werden zwölf, und aus sechs Wochen wird ein halbes Jahr. Deshalb steht am Anfang ein Termin, in dem wir die Idee auf ihren Kern zurückführen.',
          ],
          bullets: [
            'Welche Annahme soll das MVP prüfen, und woran erkennen Sie das Ergebnis?',
            'Welche Funktionen sind dafür nötig, und welche können warten?',
            'Was lässt sich mit fertigen Diensten lösen, statt es selbst zu bauen?',
            'Welche Entscheidungen müssen jetzt fallen, damit späteres Wachstum nicht verbaut ist?',
          ],
        },
        {
          h2: 'So läuft die Entwicklung',
          paragraphs: [
            'Ein MVP steht meist nach vier bis acht Wochen, je nach Umfang. Sie bekommen jede Woche einen lauffähigen Stand, den Sie ausprobieren können.',
          ],
          bullets: [
            'Scope-Termin und Festpreisangebot mit klar beschriebenem Umfang',
            'Architektur und Grundgerüst: Anmeldung, Datenmodell, Deployment vom ersten Tag an',
            'Kernfunktion in wöchentlichen Schritten, jeweils mit Stand zum Testen',
            'Launch mit Monitoring und einfacher Auswertung der Nutzung',
            'Gemeinsame Auswertung: weiterbauen, anpassen oder die Richtung ändern',
          ],
        },
        {
          h2: 'Technik, die mitwachsen kann',
          paragraphs: [
            'Auch ein kleines MVP baue ich ordentlich. Ich setze auf einen verbreiteten Stack aus React, TypeScript und Node.js mit einer relationalen Datenbank und automatisierten Deployments. Dafür finden Sie später problemlos weitere Entwickler, und nichts muss neu geschrieben werden, nur weil das Produkt funktioniert.',
            'Wo fertige Dienste Zeit sparen, etwa für Zahlungen, Anmeldung oder E-Mail-Versand, binde ich sie an, statt sie nachzubauen. Der Quellcode gehört von Anfang an Ihnen.',
          ],
        },
        {
          h2: 'Erfahrung aus der Praxis',
          paragraphs: [
            'Als Senior Developer für ein Hamburger IT-Beratungsunternehmen habe ich eine KI-Chat-App von der Softwarearchitektur bis zum MVP entwickelt. Dazu gehören die App für iOS und Android, das Backend, die Anmeldung und die Abrechnung über Stripe. Für Anmeldung und Zahlungen habe ich fertige Dienste angebunden, und das MVP ist inzwischen live.',
            'Daraus bringe ich mit, was in der frühen Phase zählt: schnell zu einem nutzbaren Stand kommen, ohne Entscheidungen zu treffen, die später teuer werden. Wenn nach dem Launch technische Führung gebraucht wird, begleite ich Ihr Team auf Wunsch als CTO auf Zeit weiter.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Wie lange dauert die Entwicklung eines MVP?',
          a: 'Ein MVP steht meist nach vier bis acht Wochen. Entscheidend ist der Umfang: Je klarer die eine Kernfunktion, desto schneller geht es. Nach dem Scope-Termin nenne ich Ihnen einen konkreten Zeitplan.',
        },
        {
          q: 'Was kostet ein MVP?',
          a: 'Das hängt vom Umfang ab. Nach einem gemeinsamen Termin erhalten Sie ein Festpreisangebot auf Basis meines Stundensatzes ab 90 €, für Produkte mit Sprachmodellen ab 110 €. So wissen Sie vor dem Start, was das MVP kostet.',
        },
        {
          q: 'Muss das MVP später neu gebaut werden?',
          a: 'Nein, das ist gerade nicht das Ziel. Ich baue das MVP auf einem verbreiteten Stack mit sauberem Datenmodell und automatisierten Deployments, sodass es weiterentwickelt werden kann. Gespart wird am Funktionsumfang, die Grundlage bleibt solide.',
        },
        {
          q: 'Wem gehört der Quellcode?',
          a: 'Ihnen. Sie erhalten das vollständige Repository und alle Zugänge. Wenn Sie später ein eigenes Team aufbauen oder den Dienstleister wechseln, können Sie ohne Abhängigkeit von mir weiterarbeiten.',
        },
        {
          q: 'Ich habe nur eine Idee und kein Konzept. Reicht das?',
          a: 'Ja. Im Erstgespräch und im Scope-Termin arbeiten wir aus der Idee heraus, was das MVP können muss. Wenn sich dabei zeigt, dass sich die Annahme auch ohne Software prüfen lässt, sage ich Ihnen das.',
        },
      ]}
    />
  )
}
