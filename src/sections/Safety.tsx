import { useLang } from '../i18n'
import { Section } from '../components/ui'

export function Safety() {
  const s = useLang().c.safety
  return (
    <Section id="safety" tone="mist" title={s.title} intro={s.intro}>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <figure className="flex flex-col gap-3 rounded-lg border-2 border-ink p-4 sm:aspect-[1.586] lg:aspect-auto">
            <p className="wide text-lg leading-tight font-bold">{s.licence}</p>
            <figcaption className="text-ink-soft">{s.licenceNote}</figcaption>
            <a href="#/safety" className="mt-auto py-2.5 font-semibold underline decoration-2 underline-offset-4">{s.termsLink} →</a>
          </figure>
          <figure className="flex min-h-44 flex-col justify-between rounded-lg bg-ink p-4 text-paper sm:aspect-[1.586] lg:aspect-auto">
            <p className="flex items-center gap-1.5 text-xs font-semibold"><span aria-hidden className="size-2 rounded-full bg-route" />{s.rec}</p>
            <figcaption className="wide text-lg leading-tight font-bold">{s.recTitle}</figcaption>
            <p className="text-xs opacity-80">{s.recPlace}</p>
          </figure>
        </div>
        <dl className="divide-y divide-ink/15 border-y border-ink/15">
          {s.items.map(([title, text]) => (
            <div key={title} className="py-5">
              <dt className="font-bold">{title}</dt>
              <dd className="mt-1 text-ink-soft">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
