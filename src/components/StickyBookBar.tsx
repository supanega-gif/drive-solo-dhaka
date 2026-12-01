import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { site } from '../config/site'
import { tk } from '../content/copy'
import { useLang } from '../i18n'
import { WaLink, btnPrimary } from './ui'

/** Phone-only booking bar. Hidden while the hero or closing buttons are on screen. */
export function StickyBookBar({ page }: { page: string }) {
  const { lang, c } = useLang()
  const [pastHero, setPastHero] = useState(false)
  const [atClosing, setAtClosing] = useState(false)
  const show = !atClosing && (page !== 'home' || pastHero) // other pages have no hero
  useEffect(() => {
    const closingButtons = document.getElementById('closing-cta')
    if (!closingButtons) return
    const io = new IntersectionObserver(([e]) => setAtClosing(e.isIntersecting))
    io.observe(closingButtons)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const heroButtons = document.getElementById('hero-cta')
    if (!heroButtons) return
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(heroButtons)
    return () => io.disconnect()
  }, [page])
  const price = tk(lang, site.tiers[0].price)
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 bg-haze/95 p-2 shadow-[0_-4px_16px_rgba(30,42,58,.15)] backdrop-blur transition-[transform,visibility] duration-300 ease-out md:hidden ${show ? '' : 'invisible translate-y-full'}`}>
      <WaLink msg={c.wa.diagnostic(price)} className={`${btnPrimary} w-full`}>
        <MessageCircle className="size-5 shrink-0" aria-hidden /> {c.bar} · {price}
      </WaLink>
    </div>
  )
}
