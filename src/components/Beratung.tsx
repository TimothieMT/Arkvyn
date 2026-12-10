import { Link } from 'react-router-dom'
import Section from './ui/Section'

const topics = [
  {
    title: 'Beratung und Coaching für Softwareunternehmen',
    paragraphs: [
      'Ich berate Geschäftsführung, Produkt und Entwicklung dazu, wo sich Sprachmodelle lohnen und wo sie nur ein weiteres System sind, das jemand pflegen muss. Dafür schaue ich mir Ihre Produkte, Ihre Abläufe und Ihr Team an. Einen allgemeinen Folienvortrag bekommen Sie von mir nicht.',
      'Im Coaching gehen wir Ihre Entscheidungen gemeinsam durch. Welcher Anwendungsfall kommt zuerst, welches Modell passt, was muss das Team können? Und wann ist klassische Software die bessere Wahl? Entscheiden müssen am Ende Sie.',
    ],
    points: [
      'Anwendungsfälle priorisieren, bevor etwas gebaut wird',
      'Coaching für Gründer, CTOs und Teamleads',
      'Qualität, Kosten und Datenschutz im laufenden Einsatz',
      'Begleitung, wenn KI ins Produkt oder in interne Abläufe soll',
    ],
  },
  {
    title: 'Seminare für KI-gestütztes Arbeiten',
    paragraphs: [
      'In den Seminaren arbeiten Ihre Leute an eigenen Aufgaben. Entwickler, Produkt, Support und Führung lernen, Sprachmodelle so einzusetzen, dass Ergebnisse prüfbar bleiben und niemand die Verantwortung an ein Chatfenster abgibt.',
      'Ein Teil richtet sich an Leute, die Entwickler führen: wie sich Rollen, Feedback und Arbeitsweise ändern, wenn das Team täglich mit KI arbeitet.',
    ],
    points: [
      'Prompting und Prüfung passend zur jeweiligen Rolle',
      'Was ins Repository, an den Kunden oder in ein Ticket darf',
      'Datenschutz: welche Daten nicht in ein Modell gehören',
      'Teamabsprachen, damit KI Zeit spart und die Qualität hält',
    ],
    note: 'Halber Tag, ganzer Tag oder eine kurze Reihe. Remote oder vor Ort in Lübeck, Hamburg und Kiel.',
  },
  {
    title: 'Personalmanagement und passende Bewerber',
    paragraphs: [
      'Wenn eine Entwicklerstelle lange offen bleibt, liegt das oft daran, dass die Rolle unscharf beschrieben ist. An der Zahl der Lebensläufe liegt es seltener. Ich helfe, die Stelle so zu fassen, dass sich passende Leute melden und das Team Bewerbungen zügig einordnen kann.',
      'KI nutze ich für Stellenprofil, Ausschreibung, Ansprache und den Abgleich mit Ihren Kriterien. Erfundene Profile liefere ich nicht. Wen Sie einladen und einstellen, entscheiden Sie.',
    ],
    points: [
      'Rollen, Feedback und Einstieg in Entwicklerteams',
      'Stellenprofil und Suchkriterien vor der Ausschreibung',
      'Ansprache und Abgleich, damit Unpassendes früh aussortiert ist',
      'Die Personalentscheidung bleibt bei Ihnen',
    ],
  },
]

export default function Beratung() {
  return (
    <Section id="beratung" surface="deep" aria-labelledby="beratung-heading">
      <div className="split">
        <header className="split__side">
          <p className="eyebrow" data-reveal="fade">Beratung &amp; Seminare</p>
          <h2 id="beratung-heading" data-reveal="blur">
            KI-Coaching, Seminare und Entwickler-Personal
          </h2>
          <p className="split__lead" data-reveal="fade">
            Neben der Entwicklung berate ich Softwareunternehmen dazu, wie KI bei ihnen im Alltag
            funktioniert. Das betrifft das Produkt, die Arbeit im Team und die Leute, die Sie einstellen.
          </p>
          <div className="btn-row split__actions" data-reveal="lift">
            <a href="#kontakt" className="btn btn--light">Format besprechen</a>
            <Link to="/ki-beratung" className="btn btn--ghost">Ausführlich lesen</Link>
          </div>
        </header>

        <div className="split__main">
          <div className="topic-list">
            {topics.map((topic, i) => (
              <article key={topic.title} data-reveal="lift">
                <p className="topic-list__num">{String(i + 1).padStart(2, '0')}</p>
                <h3>{topic.title}</h3>
                {topic.paragraphs.map(paragraph => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
                <ul className="check-list">
                  {topic.points.map(point => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {topic.note ? <p className="topic-list__note">{topic.note}</p> : null}
              </article>
            ))}
          </div>
          <p className="footnote" data-reveal="fade">
            Coaching rechne ich ab 110 € pro Stunde ab. Seminare und die Begleitung einer Suche
            kalkuliere ich nach Format. Im kostenlosen Erstgespräch klären wir, was bei Ihnen sinnvoll ist.
          </p>
        </div>
      </div>
    </Section>
  )
}
