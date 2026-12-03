import ServicePage from './ServicePage'

export default function KiIntegration() {
  return (
    <ServicePage
      metaTitle="LLM- & KI-Integration für Unternehmen aus Lübeck | Arkvyn"
      metaDescription="LLM-Integration für Unternehmen: GPT, Claude oder Open-Source-Modelle DSGVO-bewusst in Ihre Systeme einbinden. Vom Proof of Concept bis zum Produkt."
      canonical="https://arkvyn.de/ki-integration"
      eyebrow="LLM- & KI-Integration"
      h1={<>LLM-Integration für Unternehmen: KI, die im Alltag <span className="text-soft">wirklich arbeitet</span></>}
      intro="Sprachmodelle wie GPT oder Claude können Texte verstehen, Daten extrahieren und Routineaufgaben übernehmen, wenn man sie richtig in Ihre Systeme integriert. Genau das ist mein Spezialgebiet: Als Entwickler aus Lübeck binde ich LLMs für Unternehmen in ganz Deutschland so ein, dass sie in Ihren bestehenden Abläufen echten Nutzen stiften, statt als Spielerei zu enden."
      serviceName="LLM- & KI-Integration"
      serviceDescription="Integration von Large Language Models (LLMs) in Unternehmens-Software: Workflow-Automatisierung, Dokumentenanalyse, interne Wissensassistenten (RAG) und KI-Produktentwicklung, DSGVO-bewusst und von der Architektur bis zum Betrieb. Aus Lübeck, deutschlandweit."
      priceText="LLM-Projekte kalkuliere ich ab 110 €/Std. Für den Einstieg empfehle ich einen kompakten Proof of Concept: ein klar umrissener Anwendungsfall, umgesetzt in wenigen Tagen. So sehen Sie den Nutzen, bevor Sie groß investieren. Dazu kommen die laufenden Kosten des Modellanbieters, die ich Ihnen vorab anhand Ihres erwarteten Volumens abschätze."
      relatedLinks={[
        { to: '/api-integration', label: 'API-Integration' },
        { to: '/backend-entwicklung', label: 'Backend & Datenarchitektur' },
        { to: '/it-beratung', label: 'IT-Beratung' },
      ]}
      sections={[
        {
          h2: 'Was LLM-Integration im Unternehmen konkret bedeutet',
          paragraphs: [
            'LLM-Integration heißt: Ein Sprachmodell wird über Schnittstellen (APIs) mit Ihren vorhandenen Systemen verbunden, also mit Ihrem CRM, Ihrer Warenwirtschaft, Ihrem E-Mail-Postfach oder Ihrer Dokumentenablage. Das Modell arbeitet mit Ihren Daten und nach Ihren Regeln, nicht umgekehrt.',
            'Typische Bausteine sind die Anbindung von LLM-APIs an Backend-Systeme, Wissensdatenbanken mit eigenen Firmendaten (Retrieval-Augmented Generation, kurz RAG), automatisierte Workflows und die strukturierte Extraktion von Informationen aus Dokumenten wie Rechnungen, Verträgen oder Bewerbungen.',
          ],
        },
        {
          h2: 'Typische Anwendungsfälle im Mittelstand',
          paragraphs: [
            'Die wertvollsten KI-Projekte sind selten spektakulär. Sie sparen schlicht jede Woche Stunden an Routinearbeit:',
          ],
          bullets: [
            'Dokumentenanalyse: Rechnungen, Verträge oder Formulare automatisch auslesen und in Ihre Systeme übertragen',
            'E-Mail- und Support-Automatisierung: Anfragen kategorisieren, vorqualifizieren und Antwortentwürfe erstellen',
            'Interne Assistenten: Mitarbeiter fragen in normaler Sprache, die KI antwortet aus Ihren Firmendokumenten',
            'Intelligente Matching-Systeme: Produkte, Kandidaten oder Anfragen automatisch dem richtigen Ziel zuordnen',
            'Content-Pipelines: Produktbeschreibungen, Berichte oder Zusammenfassungen automatisiert erzeugen und prüfen',
          ],
        },
        {
          h2: 'So läuft ein LLM-Projekt ab',
          paragraphs: [
            'Viele KI-Vorhaben scheitern nicht an der Technik, sondern daran, dass zu früh zu groß gebaut wird. Ich gehe deshalb in überschaubaren Schritten vor, und nach jedem Schritt entscheiden Sie, ob es weitergeht:',
          ],
          bullets: [
            'Erstgespräch und Machbarkeit: Welcher Ablauf kostet heute am meisten Zeit, und lässt er sich sinnvoll mit einem LLM lösen?',
            'Proof of Concept: ein konkreter Anwendungsfall, getestet mit echten Beispielen aus Ihrem Alltag',
            'Bewertung: Wie oft liegt das Modell richtig, wo braucht es eine menschliche Prüfung, was kostet eine Anfrage?',
            'Integration: Anbindung an Ihre Systeme, Benutzeroberfläche, Rechte und Protokollierung',
            'Betrieb: Überwachung von Qualität und Kosten, Anpassung an neue Modellversionen',
          ],
        },
        {
          h2: 'Datenschutz und DSGVO beim Einsatz von LLMs',
          paragraphs: [
            'Die häufigste Sorge bei KI-Projekten ist berechtigt: Was passiert mit unseren Daten? Deshalb plane ich Datenschutz von Anfang an mit, statt ihn am Ende nachzurüsten. Je nach Sensibilität Ihrer Daten gibt es unterschiedliche Wege:',
          ],
          bullets: [
            'Business-APIs der großen Anbieter mit Auftragsverarbeitungsvertrag und, wo angeboten, Datenverarbeitung in der EU',
            'Datensparsamkeit: Personenbezogene Daten werden vor der Übergabe an das Modell entfernt oder pseudonymisiert',
            'Selbst betriebene Open-Source-Modelle auf eigenen Servern, wenn Daten Ihr Haus gar nicht verlassen dürfen',
            'Nachvollziehbarkeit: Protokolle darüber, welche Daten wann an welches Modell gingen',
            'Transparenz gegenüber Nutzern, etwa die Kennzeichnung von KI-Chatbots, wie sie der EU AI Act vorsieht',
          ],
        },
        {
          h2: 'Referenz: KI-Chat-App mit eigener Wissensbasis',
          paragraphs: [
            'Als Senior Developer für ein Hamburger IT-Beratungsunternehmen verantworte ich seit 2026 die Entwicklung einer KI-Chat-App für iOS und Android. Die Antworten der KI stützen sich auf eine eigene, kuratierte Wissensbasis statt auf das allgemeine Wissen des Sprachmodells.',
            'Meine Aufgabe umfasst das gesamte System: von der Softwarearchitektur über die Anbindung der Sprachmodelle bis zu Betrieb, Kostenkontrolle und Qualitätssicherung.',
          ],
        },
        {
          h2: 'Was ich daraus für Ihr Projekt mitbringe',
          paragraphs: [
            'Diese Produkterfahrung fließt direkt in Kundenprojekte ein: Ich weiß nicht nur, was mit LLMs möglich ist, sondern auch, wo die Fallstricke liegen, von Halluzinationen über Kostenkontrolle bis zur Frage, wann klassische Software die bessere Lösung ist.',
            'Vieles davon lässt sich auf Unternehmensanwendungen übertragen: Ein interner Assistent, der aus Ihren Handbüchern und Verträgen antwortet, braucht dieselbe saubere Aufbereitung der Quellen, dieselben Tests gegen falsche Antworten und dieselbe Kontrolle über die laufenden Kosten.',
          ],
        },
        {
          h2: 'Modellwahl und Kostenkontrolle',
          paragraphs: [
            'Nicht jedes Modell passt zu jedem Anwendungsfall. Ich wähle Modell und Anbieter nach Ihren Anforderungen aus: Qualität der Ergebnisse, Kosten pro Anfrage, Antwortzeit und Datenschutz. Einfache Aufgaben wie das Kategorisieren von E-Mails erledigt oft ein kleines, günstiges Modell; komplexe Analysen rechtfertigen ein größeres.',
            'Damit Sie nicht an einen Anbieter gebunden sind, kapsle ich den Modellzugriff hinter einer eigenen Schnittstelle. Ein späterer Wechsel auf ein günstigeres oder besseres Modell ist dann eine Konfigurationsfrage statt eines Umbaus.',
          ],
        },
        {
          h2: 'Woran Sie einen geeigneten Partner für LLM-Projekte erkennen',
          paragraphs: [
            'Rund um KI gibt es viele Anbieter, aber nur wenige bringen ein Projekt bis in den produktiven Betrieb. Achten Sie bei der Auswahl auf diese Punkte:',
          ],
          bullets: [
            'Praxis statt Folien: Hat der Anbieter LLM-Anwendungen selbst gebaut und betrieben?',
            'Ehrliche Machbarkeitseinschätzung, auch wenn die Antwort lautet: Hier lohnt sich KI nicht',
            'Erfahrung mit Ihren Systemen und Schnittstellen, denn der Großteil der Arbeit ist Integration',
            'Ein klares Konzept für Datenschutz, Kosten und Qualitätssicherung',
            'Kleine erste Schritte mit messbarem Ergebnis statt eines großen Pauschalprojekts',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Was kostet eine LLM-Integration im Unternehmen?',
          a: 'Ich arbeite ab 110 €/Std. Ein Proof of Concept für einen klar umrissenen Anwendungsfall ist in wenigen Tagen umgesetzt. Hinzu kommen die laufenden Kosten des Modellanbieters, die von der Zahl und Länge der Anfragen abhängen. Beides schätze ich im kostenlosen Erstgespräch für Ihren Fall ab.',
        },
        {
          q: 'Lassen sich ChatGPT, Claude und andere LLMs DSGVO-konform einsetzen?',
          a: 'In vielen Fällen ja: über Business-APIs mit Auftragsverarbeitungsvertrag, Datenverarbeitung in der EU, das Entfernen personenbezogener Daten vor der Übergabe oder selbst betriebene Open-Source-Modelle. Welcher Weg passt, hängt von Ihren Daten ab. Ihren Datenschutzbeauftragten binde ich gern frühzeitig ein.',
        },
        {
          q: 'Müssen wir ein eigenes KI-Modell trainieren?',
          a: 'Meist nicht. Für die meisten Anwendungsfälle reicht ein vorhandenes Modell, das über gute Anweisungen und den Zugriff auf Ihre Firmendokumente (RAG) mit Ihrem Wissen arbeitet. Fine-Tuning lohnt sich nur in Sonderfällen und wird erst geprüft, wenn einfachere Wege nicht genügen.',
        },
        {
          q: 'Wie lange dauert ein KI-Projekt?',
          a: 'Ein Proof of Concept dauert wenige Tage. Die Integration in Ihre Systeme bis zum produktiven Einsatz dauert je nach Umfang und Anzahl der angebundenen Systeme einige Wochen.',
        },
        {
          q: 'Können Sie bestehende KI-Lösungen oder Integrationen verbessern?',
          a: 'Ja. Häufige Themen sind zu hohe Kosten pro Anfrage, unzuverlässige Ergebnisse, langsame Antwortzeiten oder fehlerhafte Datenflüsse zwischen Modell und Ihren Systemen. Ich analysiere die bestehende Lösung und behebe die Ursachen.',
        },
        {
          q: 'Arbeiten Sie nur in Lübeck?',
          a: 'Nein. Ich arbeite remote mit Unternehmen in ganz Deutschland. In Lübeck, Hamburg, Kiel und Umgebung komme ich auf Wunsch auch persönlich vorbei, zum Beispiel für einen Workshop zu möglichen Anwendungsfällen.',
        },
      ]}
    />
  )
}
