import type { Tier } from '../config/site'
import { useLang } from '../i18n'
import { Pricing } from '../sections/Pricing'
import { Faq } from '../sections/Faq'

export function PackagesPage({ onBook }: { onBook: (t: Tier) => void }) {
  const p = useLang().c.pkgPage
  return (
    <>
      <section className="bg-haze">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6">
          <a href="#top" className="inline-block py-2.5 font-semibold underline-offset-4 hover:underline">{p.back}</a>
          <h1 className="wide mt-4 text-4xl font-extrabold sm:text-6xl">{p.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">{p.sub}</p>
        </div>
      </section>
      <Pricing onBook={onBook} />
      <Faq />
    </>
  )
}
