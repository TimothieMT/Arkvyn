import ServicePage from './ServicePage'

export default function WebsiteWartung() {
  return (
    <ServicePage
      metaTitle="Website-Wartung & Betreuung in Lübeck ab 89 € | Arkvyn"
      metaDescription="Website-Wartung im Monatspaket: Updates, Backups, Monitoring und kleine Änderungen, dazu schnelle Hilfe im Notfall. Vom Entwickler aus Lübeck, deutschlandweit."
      canonical="https://arkvyn.de/website-wartung"
      eyebrow="Wartung & Betreuung"
      h1={<>Website-Wartung: Ihre Seite bleibt <span className="text-soft">aktuell, sicher und erreichbar</span></>}
      intro="Nach dem Launch fängt der Betrieb an. Software veraltet, Zertifikate laufen ab, und irgendwann soll doch noch ein Text oder eine Unterseite dazu. Ich übernehme die laufende Wartung Ihrer Website oder Webanwendung zu einem festen Monatspreis, auch wenn ich sie nicht gebaut habe."
      serviceName="Website-Wartung & Betreuung"
      serviceDescription="Laufende Wartung und Betreuung von Websites und Webanwendungen im Monatspaket: Sicherheitsupdates, Backups, Monitoring, kleine Änderungen und Hilfe im Notfall. Aus Lübeck, deutschlandweit remote."
      priceText="Das Wartungspaket für eine Website gibt es ab 89 € pro Monat. Für Webanwendungen mit eigenem Backend, Shops oder mehrere Systeme kalkuliere ich das Paket nach Umfang. Größere Änderungen und Einsätze außerhalb des Pakets rechne ich nach Aufwand ab 90 €/Std. ab."
      relatedLinks={[
        { to: '/webdesign', label: 'Webdesign & Webentwicklung' },
        { to: '/devops-infrastruktur', label: 'DevOps & Infrastruktur' },
        { to: '/code-audit', label: 'Code-Audit & Review' },
        { to: '/barrierefreie-website', label: 'Barrierefreie Website' },
      ]}
      sections={[
        {
          h2: 'Warum eine Website Wartung braucht',
          paragraphs: [
            'Anders als ein gedruckter Flyer ist eine Website nie ganz fertig. Unter der Oberfläche laufen Server, Frameworks und Bibliotheken, für die regelmäßig Sicherheitsupdates erscheinen. Wer sie liegen lässt, merkt lange nichts, bis ein Formular keine E-Mails mehr verschickt, ein Zertifikat abläuft oder die Seite wegen einer bekannten Lücke gekapert wird.',
            'Wartung heißt, dass sich jemand regelmäßig darum kümmert, bevor etwas ausfällt. Sie bekommen einen festen Ansprechpartner, der Ihre Technik kennt, statt im Ernstfall erst jemanden suchen zu müssen.',
          ],
        },
        {
          h2: 'Was im Wartungspaket enthalten ist',
          paragraphs: [
            'Den genauen Umfang lege ich mit Ihnen fest, weil eine Landingpage andere Pflege braucht als ein Shop mit Warenwirtschaft. Der Kern ist immer derselbe:',
          ],
          bullets: [
            'Sicherheits- und Versionsupdates für Framework, Abhängigkeiten und Server',
            'Regelmäßige Backups und eine Wiederherstellung, die tatsächlich getestet ist',
            'Überwachung von Erreichbarkeit, Zertifikaten und Kontaktformular',
            'Ein kleines Zeitkontingent für Änderungen an Texten, Bildern und Inhalten',
            'Kurzer Bericht: was gemacht wurde und was als Nächstes ansteht',
          ],
        },
        {
          h2: 'Auch für Websites, die ich nicht gebaut habe',
          paragraphs: [
            'Viele Websites stehen ohne Betreuung da, weil die Agentur nicht mehr existiert oder der ursprüngliche Entwickler nicht mehr erreichbar ist. Ich übernehme solche Projekte, egal ob React-Anwendung, PHP-Projekt oder WordPress-Seite.',
            'Vor der Übernahme schaue ich mir Technik und Zustand an: Zugänge, Hosting, Versionsstand und offene Baustellen. Danach wissen Sie, was die Wartung kostet und ob vorher etwas repariert werden muss. Ist das System stark veraltet, schlage ich eine schrittweise Modernisierung vor, statt den alten Stand nur zu verwalten.',
          ],
        },
        {
          h2: 'Hilfe im Notfall',
          paragraphs: [
            'Die Seite ist nicht erreichbar, nach einem Update ist das Layout zerschossen oder ein Deployment hängt fest. In solchen Fällen stelle ich zuerst den Betrieb wieder her und kläre danach die Ursache, damit es nicht wieder passiert.',
            'Wartungskunden haben Vorrang, und weil ich ihr System schon kenne, geht es schneller. Ohne Wartungspaket helfe ich nach Verfügbarkeit und rechne nach Aufwand mit Eilzuschlag ab. Ich bin eine Person und keine Leitstelle: Eine Bereitschaft rund um die Uhr verspreche ich nicht, wohl aber vereinbarte Reaktionszeiten an Werktagen.',
          ],
        },
        {
          h2: 'So starten wir',
          paragraphs: [],
          bullets: [
            'Erstgespräch: Welche Systeme gibt es, wer betreut sie heute, was ist zuletzt schiefgegangen?',
            'Bestandsaufnahme: Zugänge, Hosting, Versionen, Backups und offene Risiken',
            'Angebot: fester Monatspreis mit klar beschriebenem Umfang',
            'Laufender Betrieb: Updates, Kontrolle und Ihre Änderungen, mit kurzem Bericht',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Was kostet die Wartung einer Website?',
          a: 'Das Wartungspaket für eine Website gibt es ab 89 € pro Monat. Der Preis hängt von Technik und Umfang ab: Eine Landingpage ist schneller gepflegt als ein Shop oder eine Webanwendung mit eigenem Backend. Nach einer kurzen Bestandsaufnahme nenne ich Ihnen einen festen Monatspreis.',
        },
        {
          q: 'Übernehmen Sie auch Websites, die jemand anderes gebaut hat?',
          a: 'Ja. Ich schaue mir vorher Technik, Zugänge und Zustand an und sage Ihnen, ob vor der laufenden Wartung etwas repariert werden muss. Das gilt für React-Anwendungen genauso wie für PHP-Projekte oder WordPress-Seiten.',
        },
        {
          q: 'Ist das Hosting im Wartungspaket enthalten?',
          a: 'Das Hosting läuft in der Regel auf Ihren Namen, damit Sie unabhängig bleiben. Ich richte es ein, betreue es mit und empfehle bei Bedarf einen passenden Anbieter. Die Hostingkosten selbst zahlen Sie direkt an den Anbieter.',
        },
        {
          q: 'Wie schnell reagieren Sie, wenn die Website ausfällt?',
          a: 'Für Wartungskunden vereinbare ich feste Reaktionszeiten an Werktagen. Eine Bereitschaft rund um die Uhr biete ich als Einzelperson bewusst nicht an. Wenn Ihre Anwendung das braucht, sage ich Ihnen das offen und wir planen eine passende Lösung.',
        },
        {
          q: 'Was passiert mit Änderungen, die über das Paket hinausgehen?',
          a: 'Kleine Änderungen an Inhalten sind im Kontingent enthalten. Neue Funktionen, zusätzliche Seiten oder Umbauten bespreche ich vorher mit Ihnen und rechne sie nach Aufwand ab 90 € pro Stunde ab, auf Wunsch mit Festpreisangebot.',
        },
      ]}
    />
  )
}
