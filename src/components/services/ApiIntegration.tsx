import ServicePage from './ServicePage'

export default function ApiIntegration() {
  return (
    <ServicePage
      metaTitle="API-Integration & Anbindung von Drittsystemen | Arkvyn"
      metaDescription="API-Integration und Prozessautomatisierung vom Entwickler: Shopify, Weclapp, Billbee, Keycloak, Mailjet, Google und mehr zuverlässig anbinden. Deutschlandweit."
      canonical="https://arkvyn.de/api-integration"
      eyebrow="API-Integration"
      h1={<>API-Integration: Ihre Systeme <span className="text-soft">sprechen miteinander</span></>}
      intro="In den meisten Unternehmen laufen viele Systeme nebeneinander, zum Beispiel Shop, Warenwirtschaft, CRM und Buchhaltung. Ich verbinde sie über Schnittstellen, damit niemand mehr Daten von Hand von einem System ins andere übertragen muss."
      serviceName="API-Integration & Drittanbieter-Anbindung"
      serviceDescription="API-Integration und Prozessautomatisierung für Unternehmen: Anbindung von Shopify, Weclapp, Billbee, Keycloak, Mailjet, Google und weiteren Drittsystemen, Verbindung von Onlineshop, Warenwirtschaft und Versand sowie automatisierte Abläufe: zuverlässig, wartbar und dokumentiert. Deutschlandweit."
      relatedLinks={[
        { to: '/backend-entwicklung', label: 'Backend & Datenarchitektur' },
        { to: '/full-stack-entwicklung', label: 'Full-Stack-Entwicklung' },
        { to: '/ki-integration', label: 'KI-Integration & Automatisierung' },
        { to: '/software-modernisierung', label: 'Software-Modernisierung' },
      ]}
      sections={[
        {
          h2: 'Warum API-Integrationen oft schwieriger sind als gedacht',
          paragraphs: [
            'API-Integrationen klingen nach Standardarbeit und sind doch oft knifflig. Anbieter haben undokumentierte Eigenheiten, es gibt Rate-Limits, neue API-Versionen brechen alte Aufrufe, Datenformate stimmen nicht, und die Anmeldung verhält sich in jeder Umgebung etwas anders.',
            'Ich habe in der Agentur, in der Produktentwicklung und als Freelancer viele Drittsysteme angebunden. Deshalb muss ich weniger ausprobieren und weiß, welche Fehler ich abfangen muss. Die Integration läuft dann auch weiter, wenn der Anbieter seine API ohne Ankündigung ändert.',
          ],
        },
        {
          h2: 'Systeme, mit denen ich gearbeitet habe',
          paragraphs: [
            'Diese Systeme habe ich unter anderem schon angebunden, teils in beide Richtungen, teils als Datenpipeline oder über Webhooks:',
          ],
          bullets: [
            'E-Commerce: Shopify, WooCommerce, Billbee (Order-Management, Lagerbestand)',
            'ERP & Warenwirtschaft: Weclapp, Lexoffice',
            'Authentifizierung: Keycloak (SSO, OAuth2, OIDC), JWT-basierte Eigenentwicklungen',
            'Kommunikation: Mailjet, SendGrid, Twilio',
            'Google: Maps API, Places API, Sheets API, Drive API',
            'Zahlungen: Stripe, PayPal',
            'Interne Systeme: REST-APIs, GraphQL-Endpunkte, SOAP-Schnittstellen',
          ],
        },
        {
          h2: 'Onlineshop, Warenwirtschaft und Versand verbinden',
          paragraphs: [
            'Im Onlinehandel hängt der Alltag daran, wie gut die Systeme verbunden sind. Eine Bestellung im Shop soll ohne Abtippen in der Warenwirtschaft landen, der Lagerbestand soll überall stimmen, und die Rechnung soll in der Buchhaltung ankommen.',
            'Ich richte Shops auf Shopify oder WooCommerce ein und verbinde sie mit Systemen wie Weclapp, Billbee oder Lexoffice. Dabei kläre ich zuerst, welches System für welche Daten führend ist. An dieser Frage scheitern mehr Shop-Anbindungen als an der Technik.',
          ],
          bullets: [
            'Bestellungen, Kunden und Rechnungen automatisch zwischen Shop und Warenwirtschaft übertragen',
            'Lagerbestände über mehrere Verkaufskanäle hinweg abgleichen',
            'Versanddienstleister und Sendungsverfolgung anbinden',
            'Zahlungsanbieter wie Stripe oder PayPal einbinden',
          ],
        },
        {
          h2: 'Prozessautomatisierung: wiederkehrende Abläufe abgeben',
          paragraphs: [
            'Nicht jede Automatisierung braucht KI. Oft genügt es, zwei Systeme zu verbinden und eine feste Regel zu hinterlegen. Ein ausgefülltes Formular legt dann einen Kontakt im CRM an, eine bezahlte Rechnung löst den Versand aus, und der Bericht für Montag erstellt sich von selbst.',
            'Je nach Fall setze ich solche Abläufe mit einem Workflow-Werkzeug wie n8n oder mit eigenem Code um. Werkzeuge sind schneller eingerichtet und lassen sich von Ihrem Team anpassen, eigener Code lohnt sich bei hohem Volumen oder besonderen Regeln. Wo Texte verstanden oder Dokumente ausgelesen werden müssen, kommt ein Sprachmodell dazu.',
          ],
        },
        {
          h2: 'Vom Proof of Concept zur stabilen Integration',
          paragraphs: [
            'Jede Anbindung bekommt von mir eine ordentliche Fehlerbehandlung und Logging. Wo es sinnvoll ist, baue ich Wiederholungsversuche für kurze Ausfälle ein. Außerdem dokumentiere ich die Integration so, dass Ihr Team sie später nachvollziehen und erweitern kann.',
            'Bei größeren Vorhaben gehe ich in Stufen vor. Zuerst legen wir Datenflüsse und Grenzfälle fest, dann baue ich einen Prototyp mit einem einzelnen System, und danach kommen die weiteren Systeme nach und nach dazu. Probleme tauchen so früh auf und nicht erst kurz vor dem Launch.',
          ],
        },
        {
          h2: 'Eigene APIs entwerfen und dokumentieren',
          paragraphs: [
            'Neben der Anbindung fremder Systeme entwerfe ich eigene APIs. Das sind REST-Schnittstellen nach OpenAPI-Standard mit Authentifizierung und Versionierung. Dazu schreibe ich eine Dokumentation, mit der Ihre Kunden oder Partner die Schnittstelle ohne viele Rückfragen nutzen können.',
          ],
        },
      ]}
    />
  )
}
