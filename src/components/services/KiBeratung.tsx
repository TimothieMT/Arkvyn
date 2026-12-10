import ServicePage from './ServicePage'

export default function KiBeratung() {
  return (
    <ServicePage
      metaTitle="KI-Beratung, Coaching und Seminare für Softwareunternehmen | Arkvyn"
      metaDescription="KI-Coaching für Softwareunternehmen, Seminare zu KI-gestütztem Arbeiten und Unterstützung bei Entwickler-Personal und passenden Bewerbern. Aus Lübeck, deutschlandweit."
      canonical="https://arkvyn.de/ki-beratung"
      eyebrow="KI-Beratung, Coaching & Seminare"
      h1={<>KI im Softwareunternehmen: Beratung, Seminare und <span className="text-soft">die Leute dahinter</span></>}
      intro="Sprachmodelle verändern den Code und auch die Art, wie ein Team arbeitet, geführt wird und neue Leute einstellt. Ich berate Softwareunternehmen zum Einsatz von KI, schule Teams im Arbeiten damit und unterstütze beim Personalmanagement für Entwickler. Dazu gehört auch die Suche nach passenden Bewerbern."
      serviceName="KI-Beratung, Coaching und Seminare"
      serviceDescription="Beratung und Coaching für Softwareunternehmen zu KI und LLMs, Seminare für KI-gestütztes Arbeiten sowie Unterstützung beim Personalmanagement für Entwickler und bei der Gewinnung passender Bewerber. Aus Lübeck, deutschlandweit remote oder vor Ort."
      priceText="Coaching und Beratung rechne ich ab 110 €/Std. ab. Seminare und die Begleitung einer Entwicklersuche kalkuliere ich nach Format: halber Tag, ganzer Tag oder eine kurze Reihe. Den passenden Umfang klären wir im kostenlosen Erstgespräch."
      relatedLinks={[
        { to: '/ki-integration', label: 'KI-Integration & LLM' },
        { to: '/it-beratung', label: 'IT-Beratung' },
        { to: '/cto-auf-zeit', label: 'CTO auf Zeit' },
        { to: '/full-stack-entwicklung', label: 'Full-Stack-Entwicklung' },
      ]}
      sections={[
        {
          h2: 'Drei Formate, die zusammengehören',
          paragraphs: [
            'Die technische Integration eines Sprachmodells ist ein eigenes Angebot. Hier geht es um die Menschen und die Entscheidungen drumherum: Was soll das Team mit KI tun, wie arbeitet es damit, und wen brauchen Sie dafür?',
            'Sie können die Formate einzeln buchen oder kombinieren. Ein Seminar ohne klares Ziel im Unternehmen verpufft, und eine Stellensuche ohne scharfes Rollenbild auch. Deshalb fange ich mit der Einordnung an.',
          ],
        },
        {
          h2: 'Beratung und Coaching zu KI und LLMs',
          paragraphs: [
            'Geschäftsführung, Produkt und Entwicklung sitzen oft auf derselben Frage: Wo lohnt sich ein Sprachmodell, und wo erzeugen wir nur ein weiteres System, das gepflegt werden muss? Meine Antwort richtet sich nach Ihren Produkten und Abläufen und fällt deshalb bei jedem Unternehmen anders aus.',
            'Im Coaching gehen wir konkrete Entscheidungen durch. Die Verantwortung bleibt bei Ihnen. Von mir kommt die Einschätzung aus der Praxis, also aus meiner eigenen Produktentwicklung mit Sprachmodellen und aus Kundenprojekten, in denen es um Nutzen, Kosten und Grenzen ging.',
          ],
          bullets: [
            'Welche Anwendungsfälle zuerst kommen und welche Sie lassen sollten',
            'Coaching für Gründer, CTOs und Teamleads, einzeln oder in kleiner Runde',
            'Modellwahl, Kosten und die Frage, wann ein Modell das Haus nicht verlassen darf',
            'Wie ein Team KI im Alltag nutzt, ohne Review, Tests und Verantwortung aufzugeben',
            'Übergang in die Umsetzung, wenn aus der Beratung ein konkretes Vorhaben wird',
          ],
        },
        {
          h2: 'Seminare: Personal für KI-gestütztes Arbeiten befähigen',
          paragraphs: [
            'Die Seminare sind für Leute gedacht, die mit KI arbeiten sollen. Einen Vortrag über Trends halte ich nicht. Wir nehmen Aufgaben aus Ihrem Alltag, zum Beispiel ein Ticket, eine Spezifikation, eine Kundenantwort oder ein Review.',
            'Entwickler lernen, Modelle als Werkzeug zu nutzen und die Ausgabe zu prüfen. Produkt, Support und Assistenz lernen, wo ein Entwurf hilft und wo er schadet. Führungskräfte lernen, was sie vom Team verlangen können und welche Absprachen dafür nötig sind.',
          ],
          bullets: [
            'Arbeiten mit Sprachmodellen passend zur Rolle, inklusive Prüfung der Ergebnisse',
            'Was in Code, Dokumentation, Tickets oder Kundenkommunikation gehören darf',
            'Datenschutz und Vertraulichkeit: welche Daten nicht in ein Chat-Tool gehören',
            'Teamregeln, damit der Zeitgewinn nicht mit sinkender Qualität bezahlt wird',
            'Für Führungskräfte: Rollen, Feedback und Arbeitsweise in einem Team, das KI nutzt',
          ],
        },
        {
          h2: 'Personalmanagement für Entwickler',
          paragraphs: [
            'Wer Entwickler führt, trifft dauernd Personalentscheidungen, auch ohne Personalabteilung im Rücken: Wen hole ich ins Team, wie sieht eine Rolle aus, wie läuft Feedback, wie der Einstieg. KI verändert diese Fragen, weil sich verschiebt, was eine einzelne Person beiträgt. Geführt werden muss das Team weiterhin.',
            'Ich unterstütze Inhaber und Teamleads dabei, diese Fragen für ihr Team zu klären. Das kann ein Coaching sein oder ein Seminarblock für Leute, die Entwickler führen.',
          ],
          bullets: [
            'Rollen schärfen: was die Stelle heute leisten muss, wenn KI Routine übernimmt',
            'Feedback, Erwartungen und der Einstieg neuer Entwickler',
            'Woran Sie im Gespräch erkennen, ob jemand mit KI arbeiten kann und die Verantwortung behält',
            'Was ich nicht mache: eine Personalabteilung ersetzen oder Ihr Team führen',
          ],
        },
        {
          h2: 'Passende Bewerber für die gesuchte Stelle',
          paragraphs: [
            'Am Ende sollen Bewerbungen bei Ihnen ankommen, die zur Stelle passen. Eine lange Liste beliebiger Lebensläufe hilft niemandem. Dafür muss die Rolle klar beschrieben sein, die Ausschreibung muss dazu passen, und die Kriterien müssen feststehen, bevor die ersten Unterlagen eintreffen.',
            'Sprachmodelle helfen beim Formulieren, bei der Ansprache und beim Abgleich mit Ihrem Profil. Sie erzeugen keine Bewerber. Ich liefere keine erfundenen Profile und treffe keine Einstellungsentscheidung. Wen Sie einladen und einstellen, bleibt bei Ihnen.',
          ],
          bullets: [
            'Stellenprofil und Suchkriterien, bevor die Ausschreibung rausgeht',
            'Ausschreibung und Ansprache, die zur Rolle passen und nicht nach Floskel klingen',
            'Abgleich eingehender Bewerbungen mit den Kriterien, die Sie festgelegt haben',
            'Gesprächsleitfaden für das erste Gespräch mit Entwicklern',
            'Keine erfundenen Kandidaten und keine Zusagen in Ihrem Namen',
          ],
        },
        {
          h2: 'So läuft die Zusammenarbeit',
          paragraphs: [
            'Wir starten mit einem kostenlosen Erstgespräch. Danach schlage ich ein Format vor, das zur Frage passt: ein paar Coaching-Stunden, ein Seminar oder die Begleitung einer konkreten Suche. Sie entscheiden nach jedem Schritt, ob es weitergeht.',
          ],
          bullets: [
            'Erstgespräch: woran es hakt, und ob Coaching, Seminar oder Suche das richtige Mittel ist',
            'Kurzes Konzept: Ziel, Teilnehmer, Ablauf und was Sie vorbereiten',
            'Durchführung remote oder vor Ort in Lübeck, Hamburg und Kiel',
            'Nachbereitung: was das Team mitnimmt und was als Nächstes ansteht',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Was ist der Unterschied zur KI-Integration?',
          a: 'Bei der KI-Integration baue ich Sprachmodelle in Ihre Systeme ein. Beratung, Coaching und Seminare klären davor und daneben, wo sich das lohnt, wie das Team damit arbeitet und wen Sie dafür brauchen. Beides lässt sich kombinieren, ist aber getrennt buchbar.',
        },
        {
          q: 'Für wen sind die Seminare?',
          a: 'Für Personal in Softwareunternehmen: Entwickler, Produkt, Support und Führung. Die Inhalte kommen aus Ihren Aufgaben. Ein Teil behandelt ausdrücklich die Führung von Entwicklern und den Umgang mit KI im Team.',
        },
        {
          q: 'Generieren Sie Bewerberprofile?',
          a: 'Nein. Ich helfe, eine Stelle so zu beschreiben und anzusprechen, dass sich passende Menschen bewerben, und Bewerbungen mit Ihren Kriterien abzugleichen. Erfundene Lebensläufe oder Kandidaten liefere ich nicht. Die Entscheidung über Einladung und Einstellung bleibt bei Ihnen.',
        },
        {
          q: 'Was kosten Coaching und Seminare?',
          a: 'Coaching und Beratung gibt es ab 110 € pro Stunde. Seminare und die Begleitung einer Entwicklersuche kalkuliere ich nach Format. Im kostenlosen Erstgespräch sage ich Ihnen, welcher Umfang realistisch ist.',
        },
        {
          q: 'Finden Seminare nur remote statt?',
          a: 'Remote in ganz Deutschland, und auf Wunsch vor Ort in Lübeck, Hamburg, Kiel und Umgebung. Für ein Entwicklerteam vor Ort ist ein gemeinsamer Tag oft das bessere Format.',
        },
      ]}
    />
  )
}
