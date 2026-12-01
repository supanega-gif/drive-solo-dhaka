import { site, type Tier } from '../config/site'
import { num, tk } from '../content/copy'
import { useLang } from '../i18n'
import { WaLink, btnPrimary, btnQuiet } from '../components/ui'

/** Full package list. The diagnostic books straight on WhatsApp; Core and VIP open the booking form. */
export function Pricing({ onBook }: { onBook: (t: Tier) => void }) {
  const { lang, c } = useLang()
  const p = c.pricing
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="border-t-2 border-ink">
        {site.tiers.map((t) => {
          const pkg = p.tiers[t.id]
          return (
            <div key={t.id} className={`grid gap-4 border-b border-ink/15 py-8 lg:grid-cols-[1.2fr_0.6fr_1.6fr_13rem] lg:items-start lg:gap-8 ${t.popular ? '-mx-4 bg-dawn/40 px-4 sm:-mx-6 sm:px-6' : ''}`}>
              <div>
                <h2 className="text-xl font-bold">{pkg.name}</h2>
                <p className="mt-1 text-ink-soft">{pkg.tagline}</p>
              </div>
              <p>
                <span className="wide block text-3xl font-extrabold">{tk(lang, t.price)}</span>
                <span className="text-ink-soft">{pkg.duration}</span>
              </p>
              <ul className="space-y-2 text-ink-soft">
                {pkg.features.map((f) => (
                  <li key={f} className="flex gap-3"><span aria-hidden className="mt-2.5 h-0.5 w-3 shrink-0 bg-ink/40" />{f}</li>
                ))}
              </ul>
              {t.id === 'diagnostic' ? (
                <WaLink msg={c.wa.diagnostic(tk(lang, t.price))} className={`${btnQuiet} w-full`}>{pkg.cta}</WaLink>
              ) : (
                <button onClick={() => onBook(t)} className={`${t.popular ? btnPrimary : btnQuiet} w-full`}>{pkg.cta}</button>
              )}
            </div>
          )
        })}
      </div>
      <p className="mt-6 text-ink-soft">{p.payment} {p.validity}</p>
      <p className="mt-2 text-ink-soft">{p.topUp(num(lang, site.topUp.hours), tk(lang, site.topUp.price))}</p>
      </div>
    </section>
  )
}
