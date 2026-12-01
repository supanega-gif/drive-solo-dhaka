import { site } from '../config/site'
import { num } from '../content/copy'
import { useLang } from '../i18n'
import { Logo } from '../components/Logo'
import { WaLink } from '../components/ui'

export function Footer() {
  const { lang, c } = useLang()
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm sm:flex-row sm:justify-between sm:px-6">
        <div>
          <Logo light />
          <p className="mt-2 max-w-md">{c.footer.bio}</p>
          <p className="mt-3 opacity-80">{c.footer.coverage}</p>
          <p className="mt-1 opacity-80">{c.footer.sessions}</p>
        </div>
        <div className="sm:text-right">
          <WaLink msg={c.wa.general} className="inline-block py-3 font-semibold underline-offset-4 hover:underline">
            WhatsApp {num(lang, site.whatsappDisplay)}
          </WaLink>
          <p><a href="#/safety" className="inline-block py-3 underline underline-offset-4 opacity-80 hover:opacity-100">{c.footer.terms}</a></p>
        </div>
      </div>
    </footer>
  )
}
