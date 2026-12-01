import { MessageCircle, Phone } from 'lucide-react'
import { site } from '../config/site'
import { tk } from '../content/copy'
import { useLang } from '../i18n'
import { WaLink, btnPrimary, btnQuiet } from '../components/ui'

/** Last call to book, shown at the bottom of both pages. */
export function Closing() {
  const { lang, c } = useLang()
  const price = tk(lang, site.tiers[0].price)
  return (
    <section className="bg-haze">
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-24 sm:px-6">
        <h2 className="wide max-w-3xl text-4xl leading-tight font-extrabold sm:text-5xl">{c.close.title}</h2>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">{c.close.sub}</p>
        {/* StickyBookBar watches this id */}
        <div id="closing-cta" className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WaLink msg={c.wa.diagnostic(price)} className={btnPrimary}>
            <MessageCircle className="size-5 shrink-0" aria-hidden /> {c.close.cta} · {price}
          </WaLink>
          <WaLink msg={c.wa.callback} className={btnQuiet}>
            <Phone className="size-5 shrink-0" aria-hidden /> {c.close.callback}
          </WaLink>
        </div>
      </div>
      <div aria-hidden className="h-10 bg-dawn" />
    </section>
  )
}
