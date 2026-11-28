import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLang } from '../i18n'
import { Section } from '../components/ui'

/** Accordion: one answer open at a time. */
export function Faq() {
  const f = useLang().c.faq
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Section id="faq" tone="mist" title={f.title}>
      <div className="max-w-3xl divide-y divide-ink/15 border-y border-ink/15">
        {f.items.map(([question, answer], i) => (
          <div key={i}>
            <h3>
              <button
                id={`faq-q${i}`}
                aria-expanded={open === i}
                aria-controls={`faq-a${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold"
              >
                {question}
                <ChevronDown className={`size-5 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden />
              </button>
            </h3>
            <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} hidden={open !== i} className="pb-5 text-ink-soft">
              <p className="max-w-[58ch]">{answer}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
