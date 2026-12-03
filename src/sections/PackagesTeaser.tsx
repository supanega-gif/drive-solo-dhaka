import { site } from '../config/site'
import { tk } from '../content/copy'
import { useLang } from '../i18n'
import { Section, btnQuiet } from '../components/ui'

/** Home-page price summary that links to the full packages page. */
export function PackagesTeaser() {
  const { lang, c } = useLang()
  return (
    <Section title={c.teaser.title}>
      <div className="grid gap-px overflow-hidden rounded-xl border-2 border-ink bg-ink md:grid-cols-3">
        {site.tiers.map((t) => (
          <a key={t.id} href="#/packages" className={`block p-6 hover:bg-mist ${t.popular ? 'bg-[color-mix(in_srgb,var(--color-dawn)_60%,var(--color-paper))]' : 'bg-paper'}`}>
            <p className="font-bold">{c.pricing.tiers[t.id].name}</p>
            <p className="text-sm text-ink-soft">{c.pricing.tiers[t.id].tagline}</p>
            <p className="wide mt-3 text-3xl font-extrabold">{tk(lang, t.price)}</p>
            <p className="text-ink-soft">{c.pricing.tiers[t.id].duration}</p>
          </a>
        ))}
      </div>
      <a href="#/packages" className={`${btnQuiet} mt-8`}>{c.teaser.more} →</a>
    </Section>
  )
}
