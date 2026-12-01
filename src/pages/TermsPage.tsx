import { useLang } from '../i18n'

/** Plain-language summary of the signed safety & liability agreement. Text: `terms` in copy.ts. */
export function TermsPage() {
  const { c } = useLang()
  const t = c.terms
  return (
    <>
      <section className="bg-haze">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6">
          <a href="#top" className="inline-block py-2.5 font-semibold underline-offset-4 hover:underline">{c.pkgPage.back}</a>
          <h1 className="wide mt-4 text-4xl font-extrabold sm:text-6xl">{t.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">{t.sub}</p>
        </div>
      </section>
      <section className="bg-paper">
        <div className="mx-auto max-w-3xl divide-y divide-ink/15 px-4 py-16 sm:px-6">
          {t.groups.map(([heading, points]) => (
            <div key={heading} className="py-8 first:pt-0">
              <h2 className="wide text-2xl font-extrabold">{heading}</h2>
              <ul className="mt-4 space-y-3 text-ink-soft">
                {points.map((point) => (
                  <li key={point} className="flex gap-3"><span aria-hidden className="mt-2.5 h-0.5 w-3 shrink-0 bg-ink/40" />{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
