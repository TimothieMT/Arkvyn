import ServicePage from './ServicePage'

export default function BarrierefreieWebsite() {
  return (
    <ServicePage
      metaTitle="Barrierefreie Website: BFSG-Check & Umsetzung | Arkvyn"
      metaDescription="Barrierefreie Website nach BFSG und WCAG 2.1: Audit mit Bericht und Maßnahmenliste, danach die Umsetzung im Code. Vom Entwickler aus Lübeck, deutschlandweit."
      canonical="https://arkvyn.de/barrierefreie-website"
      eyebrow="Barrierefreiheit"
      h1={<>Barrierefreie Website: <span className="text-soft">BFSG-Check und Umsetzung</span> aus einer Hand</>}
      intro="Seit Juni 2025 verpflichtet das Barrierefreiheitsstärkungsgesetz viele Online-Shops und digitale Angebote zur Barrierefreiheit. Ich prüfe Ihre Website gegen die geltenden Kriterien, sage Ihnen, wo sie durchfällt, und behebe die Mängel direkt im Code."
      serviceName="Barrierefreie Website & BFSG-Audit"
      serviceDescription="Barrierefreiheits-Audit für Websites und Online-Shops nach BFSG und WCAG 2.1 AA mit schriftlichem Bericht und priorisierter Maßnahmenliste sowie die technische Umsetzung der Korrekturen. Aus Lübeck, deutschlandweit remote."
      priceText="Ein Barrierefreiheits-Audit für eine Website oder einen Shop gibt es zum Festpreis ab 900 €. Die Umsetzung der Korrekturen rechne ich nach Aufwand ab 90 €/Std. ab oder biete sie nach dem Audit zum Festpreis an, weil der Umfang dann feststeht."
      relatedLinks={[
        { to: '/webdesign', label: 'Webdesign & Webentwicklung' },
        { to: '/code-audit', label: 'Code-Audit & Review' },
        { to: '/website-wartung', label: 'Website-Wartung & Betreuung' },
        { to: '/homepage-erstellen-lassen', label: 'Homepage erstellen lassen' },
      ]}
      sections={[
        {
          h2: 'Was das BFSG für Ihre Website bedeutet',
          paragraphs: [
            'Das Barrierefreiheitsstärkungsgesetz (BFSG) gilt seit dem 28. Juni 2025. Es verpflichtet Unternehmen, bestimmte Produkte und Dienstleistungen für Verbraucher barrierefrei anzubieten. Dazu zählen Dienstleistungen im elektronischen Geschäftsverkehr, also vor allem Online-Shops und Websites, über die Verbraucher Verträge schließen oder Termine buchen.',
            'Ausgenommen sind Kleinstunternehmen, die Dienstleistungen erbringen: weniger als zehn Beschäftigte und höchstens zwei Millionen Euro Jahresumsatz oder Bilanzsumme. Reine Angebote für Geschäftskunden fallen ebenfalls nicht unter das Gesetz. Ob Ihr Angebot betroffen ist, lässt sich meist in einem kurzen Gespräch eingrenzen. Eine verbindliche rechtliche Einschätzung gibt Ihnen ein Anwalt, ich liefere die technische Seite.',
          ],
        },
        {
          h2: 'Woran Barrierefreiheit gemessen wird',
          paragraphs: [
            'Technischer Maßstab ist die europäische Norm EN 301 549, die sich auf die Web Content Accessibility Guidelines (WCAG) 2.1 auf Stufe AA stützt. Hinter den Kürzeln stehen handfeste Fragen:',
          ],
          bullets: [
            'Lässt sich die gesamte Seite nur mit der Tastatur bedienen, vom Menü bis zum Bezahlvorgang?',
            'Sind Texte und Bedienelemente kontrastreich genug und auch bei 200 % Vergrößerung lesbar?',
            'Erkennt ein Screenreader Überschriften, Formularfelder, Fehlermeldungen und Schaltflächen?',
            'Haben Bilder sinnvolle Alternativtexte, und funktionieren Inhalte ohne Farbe als einzige Information?',
            'Bleibt die Seite benutzbar, wenn Animationen reduziert oder Schriften vergrößert werden?',
          ],
        },
        {
          h2: 'Das Audit: prüfen mit Werkzeug und von Hand',
          paragraphs: [
            'Automatische Prüfprogramme finden nur einen Teil der Barrieren. Ob ein Bestellvorgang mit der Tastatur wirklich abschließbar ist oder ein Screenreader eine Fehlermeldung vorliest, zeigt erst der manuelle Test. Ich kombiniere deshalb beides.',
            'Sie erhalten einen Bericht, der jeden Befund einem Kriterium zuordnet, die betroffene Stelle zeigt und die Behebung beschreibt. Die Liste ist nach Dringlichkeit sortiert, damit zuerst das repariert wird, was Nutzer tatsächlich aussperrt.',
          ],
          bullets: [
            'Automatisierte Prüfung aller wichtigen Seitentypen',
            'Manueller Test mit Tastatur und Screenreader auf den zentralen Wegen',
            'Bericht mit Befund, Kriterium, Fundstelle und Lösungsvorschlag',
            'Grundlage für Ihre Erklärung zur Barrierefreiheit',
          ],
        },
        {
          h2: 'Die Umsetzung: Barrieren im Code beheben',
          paragraphs: [
            'Mit dem Bericht allein ist die Seite noch nicht barrierefrei. Die Korrekturen setze ich als Entwickler selbst um. Dazu gehören eine ordentliche HTML-Struktur, beschriftete Formulare, ein sichtbarer Fokus, ausreichende Kontraste und Komponenten, die sich mit Tastatur und Hilfsmitteln bedienen lassen.',
            'Von sogenannten Overlay-Werkzeugen, die Barrierefreiheit per eingebundenem Skript versprechen, rate ich ab. Sie beheben die Ursachen im Code nicht und stören Hilfsmittel wie Screenreader nicht selten zusätzlich.',
            'Davon haben übrigens alle Besucher etwas. Eine barrierefreie Seite ist klarer aufgebaut, auf dem Smartphone leichter zu bedienen und für Suchmaschinen besser zu verstehen.',
          ],
        },
        {
          h2: 'Barrierefreiheit von Anfang an',
          paragraphs: [
            'Am günstigsten ist Barrierefreiheit, wenn sie von Beginn an mitgedacht wird. Bei neuen Websites und Webanwendungen gehört sie bei mir zum Handwerk: semantisches HTML, Tastaturbedienung und geprüfte Kontraste sind Teil der Entwicklung und kein Aufpreis am Ende.',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Muss meine Website barrierefrei sein?',
          a: 'Wenn Sie Verbrauchern online Produkte oder Dienstleistungen anbieten, etwa über einen Shop oder eine Buchungsstrecke, fällt Ihr Angebot seit dem 28. Juni 2025 in der Regel unter das BFSG. Ausgenommen sind Kleinstunternehmen mit weniger als zehn Beschäftigten und höchstens zwei Millionen Euro Jahresumsatz oder Bilanzsumme, die Dienstleistungen erbringen, sowie reine Angebote für Geschäftskunden. Die rechtliche Einordnung im Einzelfall klärt ein Anwalt.',
        },
        {
          q: 'Was kostet ein Barrierefreiheits-Audit?',
          a: 'Ein Audit für eine Website oder einen Shop gibt es zum Festpreis ab 900 €. Der Preis hängt davon ab, wie viele unterschiedliche Seitentypen und Abläufe geprüft werden. Die Umsetzung der Korrekturen biete ich danach getrennt an.',
        },
        {
          q: 'Reicht ein Plugin oder Overlay für die Barrierefreiheit?',
          a: 'Nein. Ein Overlay legt eine Bedienleiste über die Seite, ändert aber nichts an fehlenden Beschriftungen, falscher Struktur oder nicht bedienbaren Elementen im Code. Verlässlich wird eine Seite nur barrierefrei, wenn die Ursachen behoben werden.',
        },
        {
          q: 'Was droht, wenn eine Website nicht barrierefrei ist?',
          a: 'Die Marktüberwachungsbehörden können zur Nachbesserung auffordern und Bußgelder verhängen, das Gesetz sieht bis zu 100.000 € vor. Hinzu kommt das Risiko von Abmahnungen. Unabhängig davon verlieren Sie Kunden, die Ihre Seite schlicht nicht bedienen können.',
        },
        {
          q: 'Stellen Sie ein Zertifikat aus?',
          a: 'Nein. Ein amtliches Zertifikat für barrierefreie Websites gibt es nicht. Sie erhalten einen nachvollziehbaren Prüfbericht nach WCAG 2.1 AA, der als Grundlage für Ihre Erklärung zur Barrierefreiheit dient und zeigt, was geprüft und behoben wurde.',
        },
      ]}
    />
  )
}
