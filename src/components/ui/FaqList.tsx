import { useState } from 'react'
import type { FaqItem } from './faqSchema'

// Akkordeon für Startseite und Leistungsseiten. Das FAQPage-Schema erzeugt die
// jeweilige Seite aus denselben Einträgen, damit sichtbarer Text und Schema übereinstimmen.
export default function FaqList({ items, idPrefix = 'faq' }: { items: FaqItem[]; idPrefix?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="split__main faq">
      {items.map((faq, i) => {
        const open = openIndex === i
        const id = `${idPrefix}-${i}`
        return (
          <div key={faq.q} className="faq__item" data-open={open || undefined} data-reveal="lift">
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                id={`${id}-button`}
                onClick={() => setOpenIndex(open ? null : i)}
              >
                {faq.q}
                <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none">
                  <path d="m7 10 5 5 5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </h3>
            {/* Antworten bleiben im DOM (auch prerendered), werden nur visuell eingeklappt. */}
            <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`} className="faq__panel" inert={!open}>
              <div>
                <p>{faq.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
