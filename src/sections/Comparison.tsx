import { useLang } from '../i18n'
import { Section } from '../components/ui'

/** Driving school vs. lessons in your own car: a table on desktop, stacked rows on phones. */
export function Comparison() {
  const k = useLang().c.compare
  return (
    <Section id="why" title={k.title}>
      <table className="hidden w-full border-collapse text-left md:table">
        <thead>
          <tr className="border-b-2 border-ink">
            <th scope="col" className="w-36 py-3 pr-4"><span className="sr-only">—</span></th>
            <th scope="col" className="py-3 pr-6 font-semibold text-ink-soft">{k.school}</th>
            <th scope="col" className="py-3 font-semibold">{k.us}</th>
          </tr>
        </thead>
        <tbody>
          {k.rows.map(([topic, school, us]) => (
            <tr key={topic} className="border-b border-ink/15 align-top">
              <th scope="row" className="py-5 pr-4 font-semibold">{topic}</th>
              <td className="py-5 pr-6 text-ink-soft">{school}</td>
              <td className="py-5 font-medium">{us}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="divide-y divide-ink/15 border-y border-ink/15 md:hidden">
        {k.rows.map(([topic, school, us]) => (
          <div key={topic} className="py-5">
            <dt className="font-bold">{topic}</dt>
            <dd className="mt-2 font-medium">{us}</dd>
            <dd className="mt-1 text-sm text-ink-soft">{k.schoolPrefix}{school}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
