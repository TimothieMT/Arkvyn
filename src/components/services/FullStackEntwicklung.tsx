import ServicePage from './ServicePage'

export default function FullStackEntwicklung() {
  return (
    <ServicePage
      metaTitle="Full-Stack-Entwicklung mit React & Node.js | Arkvyn"
      metaDescription="Full-Stack-Webentwicklung mit React-Frontends, Node.js-APIs und skalierbaren Backends für Start-ups und Unternehmen in ganz Deutschland."
      canonical="https://arkvyn.de/full-stack-entwicklung"
      eyebrow="Full-Stack-Entwicklung"
      h1={<>Full-Stack-Entwicklung: Frontend, Backend und API <span className="text-soft">aus einer Hand</span></>}
      intro="In vielen Projekten hakt es an den Übergängen, etwa zwischen Design und Technik oder zwischen Frontend und Backend. Als Full-Stack-Entwickler baue ich beide Seiten selbst, von der React-Oberfläche bis zur Datenbankabfrage. Dadurch gibt es weniger Übergaben, an denen etwas verloren geht."
      serviceName="Full-Stack-Webentwicklung"
      serviceDescription="Full-Stack-Entwicklung mit React, TypeScript und Node.js: skalierbare Webanwendungen von der UI bis zur Datenbank, REST-APIs und Backend-Services für Start-ups und Unternehmen deutschlandweit."
      priceText="Full-Stack-Projekte rechne ich nach Aufwand ab, ab 90 €/Std. Wenn der Umfang einer Webanwendung feststeht, mache ich Ihnen nach dem kostenlosen Erstgespräch gern ein Festpreisangebot."
      relatedLinks={[
        { to: '/webdesign', label: 'Webdesign & Webentwicklung' },
        { to: '/backend-entwicklung', label: 'Backend & Datenarchitektur' },
        { to: '/mvp-entwicklung', label: 'MVP-Entwicklung' },
        { to: '/software-modernisierung', label: 'Software-Modernisierung' },
      ]}
      sections={[
        {
          h2: 'Was Full-Stack-Entwicklung bedeutet',
          paragraphs: [
            'Full-Stack heißt, dass eine Person oder ein kleines Team die gesamte Technik abdeckt, von der Oberfläche im Browser bis zur Datenbank auf dem Server. Abstimmungen gehen dadurch schneller, und die Anwendung ist am Ende einheitlicher gebaut und leichter zu warten.',
            'Bei mir gehören dazu ein responsives Frontend mit React und TypeScript, REST- oder GraphQL-APIs mit Node.js oder Go und die Datenbank dahinter (PostgreSQL oder MongoDB). Authentifizierung, Deployment und Monitoring übernehme ich ebenfalls. Übergaben zwischen einem Frontend- und einem Backend-Team entfallen, weil beides bei mir liegt.',
          ],
        },
        {
          h2: 'Technologie-Stack im Überblick',
          paragraphs: [
            'Welche Technik ich einsetze, hängt vom Projekt ab. Mit diesen Werkzeugen habe ich in produktiven Projekten gute Erfahrungen gemacht:',
          ],
          bullets: [
            'Frontend: React 18/19, TypeScript, Vite, MUI, TailwindCSS, React Router',
            'Backend: Node.js, Express, Go, Java (Spring Boot), je nach Anforderung',
            'Datenbanken: PostgreSQL, MongoDB, Redis für Caching',
            'APIs: RESTful, GraphQL, WebSockets für Echtzeit-Funktionen',
            'Authentifizierung: JWT, OAuth2, Keycloak, Session-Management',
            'Testing: Unit-Tests, Integrationstests, E2E mit Playwright',
          ],
        },
        {
          h2: 'Von der Anforderung zur produktionsreifen Anwendung',
          paragraphs: [
            'Ich bin von der ersten Skizze bis zum Go-live dabei und auf Wunsch auch danach. Am Anfang klären wir die Anforderungen und legen die Architektur fest. Dann entwickle ich in kurzen Schritten, und Sie bekommen früh Versionen zum Ausprobieren. Code-Reviews und automatisierte Tests gehören bei mir immer dazu.',
            'So lässt sich die Anwendung auch ein halbes Jahr nach dem Launch noch gut warten und erweitern, von Ihrem Team oder von mir.',
          ],
        },
        {
          h2: 'Woher meine Erfahrung kommt',
          paragraphs: [
            'Bei einer großen Full-Service-Internetagentur mit über 750 Kunden habe ich Frontends nach Designvorgaben umgesetzt, Schnittstellen zu Drittsystemen angebunden und eigene Backendsysteme entwickelt.',
            'Später habe ich an einem cloudbasierten Logistiksystem mit Java-Backend und React-Frontend gearbeitet, und aktuell entwickle ich eine KI-Chat-App mit React Native und einem TypeScript-Backend. Ich habe also auf jeder Ebene des Stacks schon Fehler gesehen und weiß, wo man aufpassen muss.',
          ],
        },
      ]}
    />
  )
}
