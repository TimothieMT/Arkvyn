import Section from './ui/Section'

const highlights = [
  'Webentwicklung & Webdesign',
  'Full-Stack- & Backend-Entwicklung',
  'KI-/LLM-Integration',
  'KI-Coaching & Seminare',
  'REST-APIs & Microservices',
  'DevOps & Infrastruktur',
]

const credentials = [
  { label: 'Standort', value: 'Lübeck, remote deutschlandweit' },
  { label: 'Erfahrung', value: '6+ Jahre' },
  { label: 'Frontend', value: 'React, TypeScript' },
  { label: 'Backend', value: 'Node.js, Go, Java, Python' },
  { label: 'Datenbanken', value: 'PostgreSQL, MongoDB' },
  { label: 'Infrastruktur', value: 'Docker, Kubernetes, Hetzner, Cloudflare' },
  { label: 'Spezialisierung', value: 'KI/LLM, Automatisierung' },
]

export default function UeberMich() {
  return (
    <Section id="ueber-mich" surface="dark" aria-labelledby="ueber-mich-heading">
      <div className="about">
        <div className="about__text">
          <p className="eyebrow" data-reveal="fade">Über mich</p>
          <h2 id="ueber-mich-heading" data-reveal="blur">
            Softwareentwickler aus Lübeck: Wer steckt hinter Arkvyn
          </h2>
          <div className="prose" data-reveal="lift">
            <p>
              Ich bin Tim Tolk, Web- und Softwareentwickler aus Lübeck. Am meisten Erfahrung habe ich
              mit Webanwendungen und Plattformen, in denen viele Daten zusammenlaufen.
            </p>
            <p>
              Unter dem Namen <strong>Arkvyn</strong> arbeite ich als Freelancer.
              Ich kümmere mich um das ganze System, also um Architektur, APIs und
              Oberfläche, und halte es dabei so einfach wie möglich.
            </p>
            <p>
              Im Frontend arbeite ich mit React und TypeScript, im Backend mit Node.js,
              Java, Go und Python. Daten liegen bei mir meist in PostgreSQL oder MongoDB,
              und gehostet wird mit Docker bei Hetzner. Meine Kunden sind Start-ups und
              Unternehmen, für die ich entwickle, automatisiere und berate. Das geht remote
              in ganz Deutschland, in Lübeck, Hamburg und Kiel auch vor Ort. Softwareunternehmen
              biete ich außerdem KI-Coaching, Seminare zum Arbeiten mit KI und Unterstützung
              bei Personalfragen im Entwicklerteam an.
            </p>
          </div>
          <ul className="numbered-list">
            {highlights.map((item, i) => (
              <li key={item} data-reveal="lift">
                <span aria-hidden="true">{i + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className="profile" aria-labelledby="profil-heading" data-reveal="lift">
          <div className="profile__head">
            <span className="profile__avatar" aria-hidden="true">TT</span>
            <div>
              <h3 id="profil-heading">Tim Tolk</h3>
              <p>Full-Stack-Softwareentwickler</p>
            </div>
          </div>
          <dl className="profile__list">
            {credentials.map(cred => (
              <div key={cred.label}>
                <dt>{cred.label}</dt>
                <dd>{cred.value}</dd>
              </div>
            ))}
          </dl>
          <p className="profile__foot">
            <span className="status-dot" aria-hidden="true" />
            Ich habe Zeit für neue Projekte. Das Erstgespräch ist kostenlos.
          </p>
        </aside>
      </div>
    </Section>
  )
}
