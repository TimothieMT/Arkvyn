import Section from './ui/Section'
import FaqList from './ui/FaqList'
import { faqs } from '../faqData'

// Das FAQPage-Schema wird in App.tsx direkt aus diesen sichtbaren Inhalten erzeugt.

export default function Faq() {
  return (
    <Section id="faq" surface="grey" aria-labelledby="faq-heading">
      <div className="split">
        <header className="split__side">
          <p className="eyebrow" data-reveal="fade">FAQ</p>
          <h2 id="faq-heading" data-reveal="blur">Häufige Fragen</h2>
          <p className="split__lead" data-reveal="fade">
            Antworten auf die häufigsten Fragen zu Webentwicklung, Preisen und Zusammenarbeit.
          </p>
        </header>

        <FaqList items={faqs} />
      </div>
    </Section>
  )
}
