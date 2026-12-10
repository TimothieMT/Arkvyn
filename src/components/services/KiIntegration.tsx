import ServicePage from './ServicePage'

export default function KiIntegration() {
  return (
    <ServicePage
      metaTitle="LLM- & KI-Integration für Unternehmen aus Lübeck | Arkvyn"
      metaDescription="LLM-Integration für Unternehmen: GPT, Claude oder Open-Source-Modelle DSGVO-bewusst in Ihre Systeme einbinden. Vom Proof of Concept bis zum Produkt."
      canonical="https://arkvyn.de/ki-integration"
      eyebrow="LLM- & KI-Integration"
      h1={<>LLM-Integration für Unternehmen: KI, die im Alltag <span className="text-soft">mitarbeitet</span></>}
      intro="Sprachmodelle wie GPT oder Claude können Texte verstehen, Daten aus Dokumenten ziehen und Routineaufgaben übernehmen. Dafür müssen sie aber an Ihre Systeme angeschlossen sein. Darauf habe ich mich spezialisiert. Von Lübeck aus binde ich LLMs für Unternehmen in ganz Deutschland in bestehende Abläufe ein, sodass sie dort jeden Tag Arbeit abnehmen."
      serviceName="LLM- & KI-Integration"
      serviceDescription="Integration von Large Language Models (LLMs) in Unternehmens-Software: Workflow-Automatisierung, Dokumentenanalyse, interne Wissensassistenten (RAG) und KI-Produktentwicklung, DSGVO-bewusst und von der Architektur bis zum Betrieb. Aus Lübeck, deutschlandweit."
      priceText="LLM-Projekte rechne ich ab 110 €/Std. ab. Für den Einstieg empfehle ich einen kleinen Proof of Concept, also einen einzelnen Anwendungsfall, den ich in wenigen Tagen umsetze. Dann sehen Sie, was es bringt, bevor Sie mehr Geld ausgeben. Dazu kommen die laufenden Kosten des Modellanbieters. Die schätze ich Ihnen vorab anhand des erwarteten Volumens."
      relatedLinks={[
        { to: '/api-integration', label: 'API-Integration' },
        { to: '/backend-entwicklung', label: 'Backend & Datenarchitektur' },
        { to: '/it-beratung', label: 'IT-Beratung' },
        { to: '/ki-beratung', label: 'KI-Beratung, Coaching & Seminare' },
      ]}
      sections={[
        {
          h2: 'Was LLM-Integration im Unternehmen bedeutet',
          paragraphs: [
            'Bei einer LLM-Integration wird ein Sprachmodell über Schnittstellen (APIs) mit Ihren vorhandenen Systemen verbunden, also zum Beispiel mit CRM, Warenwirtschaft, E-Mail-Postfach oder Dokumentenablage. Das Modell arbeitet dann mit Ihren Daten und hält sich an Ihre Regeln.',
            'Meist besteht so ein Projekt aus wenigen Bausteinen. Das Modell wird an Ihr Backend angebunden und bekommt Zugriff auf eine Wissensdatenbank mit Ihren Firmendaten (Retrieval-Augmented Generation, kurz RAG). Dazu kommen automatisierte Workflows und das Auslesen von Informationen aus Dokumenten wie Rechnungen, Verträgen oder Bewerbungen.',
          ],
        },
        {
          h2: 'Typische Anwendungsfälle im Mittelstand',
          paragraphs: [
            'Die KI-Projekte, die sich am meisten lohnen, sind meist unspektakulär. Sie sparen jede Woche ein paar Stunden Routinearbeit.',
          ],
          bullets: [
            'Dokumentenanalyse: Rechnungen, Verträge oder Formulare automatisch auslesen und in Ihre Systeme übertragen',
            'E-Mail- und Support-Automatisierung: Anfragen kategorisieren, vorqualifizieren und Antwortentwürfe erstellen',
            'Interne Assistenten: Mitarbeiter fragen in normaler Sprache, die KI antwortet aus Ihren Firmendokumenten',
            'Matching: Produkte, Kandidaten oder Anfragen automatisch dem richtigen Ziel zuordnen',
            'Content-Pipelines: Produktbeschreibungen, Berichte oder Zusammenfassungen automatisiert erzeugen und prüfen',
          ],
        },
        {
          h2: 'So läuft ein LLM-Projekt ab',
          paragraphs: [
            'Viele KI-Vorhaben scheitern, weil zu früh zu groß gebaut wird. Ich gehe deshalb in kleinen Schritten vor, und nach jedem Schritt entscheiden Sie, ob es weitergeht.',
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
            'Fast jeder Kunde fragt zuerst, was mit seinen Daten passiert. Die Frage ist berechtigt, und ich plane den Datenschutz deshalb von Anfang an mit. Je nachdem, wie sensibel Ihre Daten sind, gibt es verschiedene Wege:',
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
            'Als Senior Developer für ein Hamburger IT-Beratungsunternehmen verantworte ich seit 2026 die Entwicklung einer KI-Chat-App für iOS und Android. Die KI antwortet dort aus einer eigenen, gepflegten Wissensbasis und verlässt sich nicht auf das allgemeine Wissen des Sprachmodells.',
            'Die Wissensbasis entsteht aus Videos und Dokumenten. Die Transkripte werden nach Sprechern getrennt und zu einzelnen Aussagen verdichtet, bevor sie in der Vektordatenbank Qdrant landen. Die Embeddings berechnet ein selbst betriebenes Modell, und ein Reranker sortiert die Treffer, bevor das Sprachmodell antwortet.',
            'Ich bin für das gesamte System zuständig. Dazu gehören die Softwarearchitektur, die Anbindung der Sprachmodelle, der Betrieb, die Kostenkontrolle und die Qualitätssicherung. Jeder Nutzer hat ein Tageslimit, damit die Kosten planbar bleiben, und automatische Tests prüfen, ob das Modell etwas erfindet.',
            'Zuhören und sprechen kann die App auch. Die Spracherkennung läuft mit einem selbst betriebenen Whisper-Modell, die Sprachausgabe über ElevenLabs, und für einen Teil der Nutzer gibt es einen Live-Avatar.',
          ],
        },
        {
          h2: 'Was ich daraus für Ihr Projekt mitbringe',
          paragraphs: [
            'Aus dieser Arbeit weiß ich, was mit LLMs geht und woran es in der Praxis hakt. Modelle halluzinieren, die Kosten können aus dem Ruder laufen, und manchmal ist klassische Software schlicht die bessere Lösung.',
            'Vieles davon gilt genauso für Unternehmensanwendungen. Ein interner Assistent, der aus Ihren Handbüchern und Verträgen antwortet, braucht gut aufbereitete Quellen, Tests gegen falsche Antworten und jemanden, der die laufenden Kosten im Blick behält.',
          ],
        },
        {
          h2: 'Modellwahl und Kostenkontrolle',
          paragraphs: [
            'Welches Modell passt, hängt vom Anwendungsfall ab. Bei der Auswahl schaue ich auf die Qualität der Ergebnisse, die Kosten pro Anfrage, die Antwortzeit und den Datenschutz. E-Mails kategorisieren kann oft schon ein kleines, günstiges Modell. Für aufwendige Analysen lohnt sich ein größeres.',
            'Damit Sie nicht an einen Anbieter gebunden sind, kapsle ich den Modellzugriff hinter einer eigenen Schnittstelle. Wenn Sie später auf ein günstigeres oder besseres Modell wechseln wollen, ändere ich die Konfiguration und muss nichts umbauen. In der Chat-App springt auf diese Weise automatisch das Modell eines zweiten Anbieters ein, wenn der erste ausfällt.',
          ],
        },
        {
          h2: 'Woran Sie einen geeigneten Partner für LLM-Projekte erkennen',
          paragraphs: [
            'KI-Anbieter gibt es inzwischen viele. Bis in den produktiven Betrieb kommen die wenigsten Projekte. Auf diese Punkte würde ich bei der Auswahl achten:',
          ],
          bullets: [
            'Hat der Anbieter LLM-Anwendungen selbst gebaut und betrieben?',
            'Sagt er Ihnen auch, wenn sich KI für Ihren Fall nicht lohnt?',
            'Kennt er Ihre Systeme und Schnittstellen? Der größte Teil der Arbeit ist Integration.',
            'Gibt es ein Konzept für Datenschutz, Kosten und Qualitätssicherung?',
            'Fängt er klein an, mit einem Ergebnis, das sich messen lässt?',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Was kostet eine LLM-Integration im Unternehmen?',
          a: 'Ich arbeite ab 110 €/Std. Ein Proof of Concept für einen einzelnen Anwendungsfall ist in wenigen Tagen umgesetzt. Hinzu kommen die laufenden Kosten des Modellanbieters, die von der Zahl und Länge der Anfragen abhängen. Beides schätze ich im kostenlosen Erstgespräch für Ihren Fall ab.',
        },
        {
          q: 'Lassen sich ChatGPT, Claude und andere LLMs DSGVO-konform einsetzen?',
          a: 'In vielen Fällen ja. Möglich sind Business-APIs mit Auftragsverarbeitungsvertrag und Datenverarbeitung in der EU, das Entfernen personenbezogener Daten vor der Übergabe oder selbst betriebene Open-Source-Modelle. Welcher Weg passt, hängt von Ihren Daten ab. Ihren Datenschutzbeauftragten binde ich gern frühzeitig ein.',
        },
        {
          q: 'Müssen wir ein eigenes KI-Modell trainieren?',
          a: 'Meist nicht. Für die meisten Anwendungsfälle reicht ein vorhandenes Modell, das über gute Anweisungen und den Zugriff auf Ihre Firmendokumente (RAG) mit Ihrem Wissen arbeitet. Fine-Tuning lohnt sich nur in Sonderfällen. Ich prüfe es erst, wenn die einfacheren Wege nicht genügen.',
        },
        {
          q: 'Wie lange dauert ein KI-Projekt?',
          a: 'Ein Proof of Concept dauert wenige Tage. Bis das Ganze in Ihre Systeme eingebunden ist und produktiv läuft, vergehen einige Wochen, je nachdem, wie viele Systeme angebunden werden.',
        },
        {
          q: 'Können Sie bestehende KI-Lösungen oder Integrationen verbessern?',
          a: 'Ja. Meistens geht es um zu hohe Kosten pro Anfrage, unzuverlässige Ergebnisse, lange Antwortzeiten oder Fehler im Datenfluss zwischen Modell und Ihren Systemen. Ich schaue mir die bestehende Lösung an, suche die Ursache und behebe sie.',
        },
        {
          q: 'Arbeiten Sie nur in Lübeck?',
          a: 'Nein. Ich arbeite remote mit Unternehmen in ganz Deutschland. In Lübeck, Hamburg, Kiel und Umgebung komme ich auf Wunsch auch persönlich vorbei, zum Beispiel für einen Workshop zu möglichen Anwendungsfällen.',
        },
      ]}
    />
  )
}
