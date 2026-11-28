import { MessageCircle } from 'lucide-react'
import { site } from '../config/site'
import { tk } from '../content/copy'
import { useLang } from '../i18n'
import { Placeholder, WaLink, btnPrimary, btnQuiet } from '../components/ui'

export function Hero() {
  const { lang, c } = useLang()
  const price = tk(lang, site.tiers[0].price)
  return (
    <section id="top" className="relative overflow-hidden bg-haze">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-24 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pt-16 lg:pb-32">
        <div>
          <h1 className="wide text-[2.4rem] leading-[1.08] font-extrabold sm:text-6xl lg:text-[4.1rem]">{c.hero.h1}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{c.hero.sub}</p>
          {/* StickyBookBar watches this id */}
          <div id="hero-cta" className="mt-10 flex flex-col gap-3 sm:flex-row">
            <WaLink msg={c.wa.diagnostic(price)} className={btnPrimary}>
              <MessageCircle className="size-5 shrink-0" aria-hidden /> {c.hero.cta} · {price}
            </WaLink>
            <a href="#/packages" className={btnQuiet}>{c.hero.second}</a>
          </div>
        </div>
        {site.heroPhoto ? (
          <img src={import.meta.env.BASE_URL + site.heroPhoto} alt="" className="aspect-[5/4] w-full rounded-xl object-cover" />
        ) : (
          <Placeholder ratio="aspect-[5/4]" note={c.heroPhoto} />
        )}
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-10 bg-dawn" />
    </section>
  )
}
