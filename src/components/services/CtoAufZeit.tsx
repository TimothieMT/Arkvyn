import ServicePage from './ServicePage'

export default function CtoAufZeit() {
  return (
    <ServicePage
      metaTitle="CTO auf Zeit: Fractional CTO für Start-ups & KMU | Arkvyn"
      metaDescription="CTO auf Zeit für Start-ups und KMU: Architektur, Roadmap, Dienstleistersteuerung und Mentoring an festen Tagen im Monat. Aus Lübeck, deutschlandweit."
      canonical="https://arkvyn.de/cto-auf-zeit"
      eyebrow="CTO auf Zeit"
      h1={<>CTO auf Zeit: technische Leitung, <span className="text-soft">wenn Sie sie brauchen</span></>}
      intro="Viele Start-ups und kleine Unternehmen brauchen technische Führung, aber keine volle Stelle dafür. Als CTO auf Zeit übernehme ich diese Rolle an festen Tagen im Monat: Ich treffe mit Ihnen die Architekturentscheidungen, steuere Dienstleister und bringe Ihr Entwicklerteam voran."
      serviceName="CTO auf Zeit (Fractional CTO)"
      serviceDescription="Fractional CTO für Start-ups und kleine Unternehmen: technische Leitung an festen Tagen im Monat mit Architekturentscheidungen, Roadmap, Dienstleistersteuerung, Einstellungsgesprächen und Mentoring für Entwickler. Aus Lübeck, deutschlandweit remote oder vor Ort."
      priceText="CTO auf Zeit rechne ich als festes Monatskontingent ab, in der Regel ein bis vier Tage pro Monat, auf Basis meines Beratungssatzes ab 110 €/Std. Mentoring für einzelne Entwickler ist auch stundenweise buchbar."
      relatedLinks={[
        { to: '/it-beratung', label: 'IT-Beratung' },
        { to: '/code-audit', label: 'Code-Audit & Review' },
        { to: '/mvp-entwicklung', label: 'MVP-Entwicklung' },
        { to: '/ki-beratung', label: 'KI-Beratung, Coaching & Seminare' },
      ]}
      sections={[
        {
          h2: 'Für wen ein CTO auf Zeit passt',
          paragraphs: [
            'Die Rolle passt, wenn Technik für Ihr Geschäft entscheidend ist, aber niemand in der Führung sie verantwortet. Entscheidungen fallen dann nebenbei, durch den lautesten Dienstleister oder gar nicht.',
          ],
          bullets: [
            'Gründerteams ohne technischen Mitgründer',
            'Unternehmen, die Software von einer Agentur bauen lassen und jemanden auf ihrer Seite des Tisches brauchen',
            'Kleine Entwicklerteams ohne erfahrene Leitung',
            'Firmen, die eine CTO-Stelle besetzen wollen und die Zeit bis dahin überbrücken',
          ],
        },
        {
          h2: 'Was ich als CTO auf Zeit übernehme',
          paragraphs: [
            'In dieser Rolle gehöre ich zu Ihrem Team und bin für die Technik verantwortlich. Was genau dazugehört, legen wir zu Beginn fest und passen es an, wenn sich Ihr Unternehmen entwickelt.',
          ],
          bullets: [
            'Architektur und Technologieauswahl, die zu Budget und Team passen',
            'Technische Roadmap: was zuerst gebaut wird und was warten kann',
            'Steuerung von Agenturen und Freelancern, inklusive Abnahme der Ergebnisse',
            'Einstellungsgespräche und die Einschätzung von Bewerbern für Entwicklerstellen',
            'Übersetzung zwischen Geschäftsführung, Produkt und Entwicklung',
            'Ansprechpartner für Investoren und Kunden bei technischen Fragen',
          ],
        },
        {
          h2: 'Mentoring für Ihr Entwicklerteam',
          paragraphs: [
            'Ein Team aus überwiegend jungen Entwicklern liefert oft viel, aber niemand prüft, ob die Richtung stimmt. Regelmäßige Code-Reviews und gemeinsames Arbeiten am Code bringen hier mehr als jede Schulung von der Stange.',
            'Mentoring ist Teil des Mandats oder einzeln buchbar: feste Termine, in denen wir an echten Aufgaben aus Ihrem Projekt arbeiten.',
          ],
          bullets: [
            'Regelmäßige Code-Reviews mit begründetem Feedback',
            'Pair-Programming an schwierigen Stellen',
            'Gemeinsame Standards für Tests, Reviews und Deployments',
            'Ansprechpartner für Fragen, die im Team sonst niemand beantworten kann',
          ],
        },
        {
          h2: 'Was die Rolle nicht ist',
          paragraphs: [
            'Ein CTO auf Zeit ist kein Vollzeit-Ersatz. Ich bin an den vereinbarten Tagen für Sie da und dazwischen für dringende Fragen erreichbar, sitze aber nicht täglich im Büro. Eine Organstellung oder Geschäftsführung übernehme ich nicht.',
            'Wenn Ihr Unternehmen so weit wächst, dass eine feste Stelle sinnvoll wird, helfe ich bei der Suche und bei der Übergabe. Das Ziel ist ein Team, das mich irgendwann nicht mehr braucht.',
          ],
        },
        {
          h2: 'So läuft das Mandat',
          paragraphs: [],
          bullets: [
            'Erstgespräch: Wo fehlt die technische Führung heute am meisten?',
            'Einstieg: Bestandsaufnahme von Code, Team und laufenden Verträgen',
            'Fester Rhythmus: vereinbarte Tage pro Monat, dazu kurze Wege für Dringendes',
            'Regelmäßiger Rückblick: Was hat sich bewegt, was steht als Nächstes an?',
          ],
        },
      ]}
      faqs={[
        {
          q: 'Was macht ein CTO auf Zeit?',
          a: 'Ein CTO auf Zeit, auch Fractional CTO genannt, übernimmt die technische Leitung eines Unternehmens in Teilzeit. Dazu gehören Architekturentscheidungen, die technische Roadmap, die Steuerung von Dienstleistern und die Führung des Entwicklerteams, ohne dass eine volle Stelle besetzt werden muss.',
        },
        {
          q: 'Was kostet ein CTO auf Zeit?',
          a: 'Ich rechne ein festes Monatskontingent ab, in der Regel ein bis vier Tage pro Monat, auf Basis meines Beratungssatzes ab 110 € pro Stunde. Der passende Umfang hängt davon ab, wie groß Ihr Team ist und wie viele Entscheidungen anstehen.',
        },
        {
          q: 'Worin liegt der Unterschied zur IT-Beratung?',
          a: 'IT-Beratung beantwortet eine konkrete Frage und endet mit einer Empfehlung. Als CTO auf Zeit bleibe ich und trage die Entscheidung mit: Ich begleite die Umsetzung, steuere die Beteiligten und stehe für das Ergebnis ein.',
        },
        {
          q: 'Entwickeln Sie in dieser Rolle auch selbst?',
          a: 'Wenn es sinnvoll ist, ja. Der Schwerpunkt liegt aber auf Entscheidungen und Führung. Größere Entwicklungsarbeit vereinbaren wir getrennt, damit die Leitungsaufgaben nicht untergehen.',
        },
        {
          q: 'Wie lange läuft ein solches Mandat?',
          a: 'Das hängt vom Anlass ab. Manche Mandate überbrücken einige Monate bis zu einer Festanstellung, andere laufen dauerhaft mit wenigen Tagen im Monat. Die Laufzeit vereinbaren wir zu Beginn und passen sie bei Bedarf an.',
        },
      ]}
    />
  )
}
