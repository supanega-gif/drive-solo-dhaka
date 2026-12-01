import { useLang } from '../i18n'
import { Section } from '../components/ui'

/** What happens after the WhatsApp message, in order. */
export function Steps() {
  const s = useLang().c.steps
  return (
    <Section tone="mist" title={s.title}>
      <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {s.items.map(([title, text], i) => (
          <li key={title} className="border-t-2 border-ink pt-4">
            <h3 className="text-lg font-bold">{s.n(i + 1)}. {title}</h3>
            <p className="mt-2 text-ink-soft">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
