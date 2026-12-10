import ServicePage from './ServicePage'

export default function HomepageErstellen() {
  return (
    <ServicePage
      metaTitle="Homepage erstellen lassen in Lübeck ab 1.200 € | Arkvyn"
      metaDescription="Homepage erstellen lassen: Festpreis ab 1.200 €, transparente Pakete und voller Quellcode-Besitz für Selbstständige und Unternehmen in Lübeck und deutschlandweit."
      canonical="https://arkvyn.de/homepage-erstellen-lassen"
      eyebrow="Homepage erstellen lassen"
      h1={<>Homepage erstellen lassen <span className="text-soft">zum Festpreis</span>, ohne Überraschungen</>}
      intro="Sie brauchen eine Homepage und möchten sich nicht selbst mit Baukästen, Technik und Kleingedrucktem herumschlagen. Als Webentwickler aus Lübeck nehme ich Ihnen das ab. Ich kümmere mich um Struktur, Design, Entwicklung und Livegang, und den Preis vereinbaren wir vorher."
      serviceName="Homepage-Erstellung"
      serviceDescription="Professionelle Homepage-Erstellung zum Festpreis: Landingpages ab 1.200 €, Business-Websites ab 2.800 €, inklusive responsivem Design, Kontaktformular und SEO-Grundlagen. Aus Lübeck, deutschlandweit."
      priceText="Die Landingpage (eine Seite, Kontaktformular, SEO-Grundlagen, zwei Revisionsrunden) kostet ab 1.200 € einmalig. Die Business-Website mit 3 bis 5 Seiten, CMS-Anbindung und drei Revisionsrunden gibt es ab 2.800 €. Texte, Bilder und Hosting sind nicht enthalten, dabei berate ich Sie aber gern."
      relatedLinks={[
        { to: '/webdesign', label: 'Webdesign & Webentwicklung' },
        { to: '/ki-integration', label: 'KI-Integration & LLM-Entwicklung' },
        { to: '/website-wartung', label: 'Website-Wartung & Betreuung' },
        { to: '/barrierefreie-website', label: 'Barrierefreie Website' },
      ]}
      sections={[
        {
          h2: 'Was kostet es, eine Homepage erstellen zu lassen?',
          paragraphs: [
            'Je nach Anbieter zahlen Sie zwischen ein paar hundert und mehreren zehntausend Euro. Damit Sie planen können, arbeite ich mit Festpreisen. Eine Landingpage kostet bei mir ab 1.200 €, eine Unternehmenswebsite mit mehreren Seiten ab 2.800 €. Beides zahlen Sie einmalig, die Einrichtung ist enthalten, und monatliche Baukasten-Gebühren fallen nicht an.',
            'Der Preis steht fest, bevor ich anfange. Änderungswünsche decken die enthaltenen Revisionsrunden ab. Wenn etwas darüber hinausgeht, sage ich Ihnen vorher, was es kostet.',
          ],
        },
        {
          h2: 'Das ist in jedem Paket enthalten',
          paragraphs: [
            'Egal welches Paket Sie wählen, diese Punkte sind immer dabei:',
          ],
          bullets: [
            'Responsives Design, das auf dem Smartphone genauso gut aussieht wie am Desktop',
            'Kontaktformular mit Spam-Schutz und DSGVO-bewusster Umsetzung',
            'SEO-Grundlagen wie Meta-Tags, strukturierte Daten, Sitemap und schnelle Ladezeiten',
            'Impressum- und Datenschutz-Seiten technisch vorbereitet',
            'Der Quellcode gehört Ihnen, Sie sind also weder an mich noch an einen Anbieter gebunden',
          ],
        },
        {
          h2: 'So läuft die Zusammenarbeit ab: deutschlandweit remote',
          paragraphs: [
            'Für die Zusammenarbeit müssen wir nicht am selben Ort sein. Das Erstgespräch führen wir per Video-Call, Abstimmungen laufen per E-Mail oder Telefon, und Zwischenstände sehen Sie als Vorschau im Browser. So arbeite ich mit Kunden in ganz Deutschland. Wenn Sie in Lübeck, Hamburg, Kiel oder der Umgebung sitzen, komme ich auch gern vorbei.',
            'Vom Erstgespräch bis zum Livegang dauert es meist zwei bis sechs Wochen, je nachdem, wie umfangreich die Seite ist und wie schnell Ihr Feedback kommt. Eine klickbare Vorschau bekommen Sie früh, sodass Sie die Website von Anfang an wachsen sehen.',
          ],
        },
        {
          h2: 'Warum ich ohne Baukasten arbeite',
          paragraphs: [
            'Hinter vielen Angeboten zum Thema „Homepage erstellen lassen“ stecken Baukästen oder gekaufte Templates. Anfangs sieht das gut aus. Die Probleme kommen später, bei der Ladezeit, beim Google-Ranking und sobald etwas erweitert werden soll.',
            'Ich schreibe Ihre Website selbst, mit React und TypeScript. Dahinter stehen über sechs Jahre Softwareentwicklung, unter anderem für eine große Internetagentur mit über 750 Kunden und an einem cloudbasierten Logistiksystem. Und Sie haben mit mir einen festen Ansprechpartner, den Sie direkt erreichen.',
          ],
        },
      ]}
    />
  )
}
