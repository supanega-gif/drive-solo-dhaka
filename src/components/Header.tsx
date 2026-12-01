import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { useLang } from '../i18n'
import { Logo } from './Logo'
import { WaLink } from './ui'

// Menu links, in the same order as `nav` in copy.ts. '#/...' links are separate pages.
const links = ['#why', '#/safety', '#/packages', '#faq']
const underline = 'underline decoration-ink decoration-[3px]'

export function Header({ page }: { page: string }) {
  const { lang, c, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const [inView, setInView] = useState('') // home-page section currently on screen
  const active = location.hash.startsWith('#/') ? location.hash : inView

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setInView(`#${e.target.id}`)
    }, { rootMargin: '-40% 0px -55% 0px' })
    for (const href of links) {
      const el = href.startsWith('#/') ? null : document.querySelector(href)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [page])

  const navLink = (href: string, i: number, className: string) => (
    <a
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      aria-current={active === href ? 'location' : undefined}
      className={`font-medium underline-offset-8 ${className} ${active === href ? underline : ''}`}
    >
      {c.nav[i]}
    </a>
  )

  return (
    <header className="sticky top-0 z-40 bg-haze/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="py-3"><Logo /></a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {links.map((href, i) => navLink(href, i, 'py-2 hover:underline'))}
        </nav>
        <div className="flex items-center gap-2">
          <WaLink msg={c.wa.general} className="hidden min-h-11 items-center gap-2 rounded-md px-3 font-semibold hover:bg-ink/5 sm:inline-flex">
            <MessageCircle className="size-5" aria-hidden /> WhatsApp
          </WaLink>
          <button
            onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
            aria-label={c.switchLabel}
            lang={lang === 'en' ? 'bn' : 'en'}
            className="min-h-11 rounded-md border-2 border-ink px-3 font-semibold hover:bg-ink/5"
          >
            {c.switchTo}
          </button>
          <button
            className="flex size-11 items-center justify-center rounded-md lg:hidden"
            aria-label={open ? c.menuClose : c.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="border-t border-ink/15 px-4 pb-4 lg:hidden" aria-label="Mobile">
          {links.map((href, i) => navLink(href, i, 'block py-3 text-lg'))}
        </nav>
      )}
    </header>
  )
}
