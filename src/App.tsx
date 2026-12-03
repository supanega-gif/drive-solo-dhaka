// App shell: language, which page is showing, and the booking form.
import { useEffect, useRef, useState } from 'react'
import type { Tier } from './config/site'
import { copy, type Lang } from './content/copy'
import { LangContext } from './i18n'
import { Header } from './components/Header'
import { BookingModal } from './components/BookingModal'
import { PageTransition, timing } from './components/PageTransition'
import { StickyBookBar } from './components/StickyBookBar'
import { HomePage } from './pages/HomePage'
import { PackagesPage } from './pages/PackagesPage'
import { TermsPage } from './pages/TermsPage'
import { Closing } from './sections/Closing'
import { Footer } from './sections/Footer'

// The language choice is remembered in the browser. try/catch: storage can be blocked (private mode).
function savedLang(): Lang {
  try { return localStorage.getItem('lang') === 'bn' ? 'bn' : 'en' } catch { return 'en' }
}

// Several pages on one static site (GitHub Pages has no server routing): '#/packages' and '#/safety' are pages,
// any other hash is the home page, scrolled to that section.
const pages = { '#/packages': 'packages', '#/safety': 'terms' } as const
const currentPage = (): 'home' | 'packages' | 'terms' => pages[location.hash as keyof typeof pages] ?? 'home'

// getElementById, not querySelector: hashes like Facebook's '#_=_' are not valid selectors
const scrollToSection = () => document.getElementById(location.hash.slice(1) || 'top')?.scrollIntoView()

export default function App() {
  const [lang, setLangState] = useState<Lang>(savedLang)
  const setLang = (l: Lang) => {
    setLangState(l)
    try { localStorage.setItem('lang', l) } catch { /* choice lasts this visit only */ }
  }
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  // a shared link such as '.../#faq' must land on its section
  useEffect(() => {
    if (location.hash && currentPage() === 'home') scrollToSection()
  }, [])

  const [page, setPage] = useState(currentPage)
  const shown = useRef(page) // the page on screen, read by the hashchange handler
  const [transition, setTransition] = useState(0) // key of the running page-change animation, 0 = none
  useEffect(() => {
    let swap = 0, end = 0
    const show = () => {
      shown.current = currentPage()
      setPage(shown.current)
      if (shown.current !== 'home') scrollTo(0, 0)
      else requestAnimationFrame(scrollToSection)
    }
    const onHashChange = () => {
      clearTimeout(swap)
      if (currentPage() === shown.current) return show() // same page: just scroll to the section
      // another page: the car animation runs, and the page swaps while the smoke covers the screen
      setTransition(Date.now())
      const t = timing()
      swap = setTimeout(show, t.swap)
      clearTimeout(end)
      end = setTimeout(() => setTransition(0), t.end)
    }
    addEventListener('hashchange', onHashChange)
    return () => { removeEventListener('hashchange', onHashChange); clearTimeout(swap); clearTimeout(end) }
  }, [])

  const [booking, setBooking] = useState<Tier | null>(null) // package open in the booking form

  return (
    <LangContext.Provider value={{ lang, c: copy[lang], setLang }}>
      <div className="pb-20 md:pb-0">
        <Header page={page} />
        <main>
          {page === 'packages' && <PackagesPage onBook={setBooking} />}
          {page === 'terms' && <TermsPage />}
          {page === 'home' && <HomePage />}
          <Closing />
        </main>
        <Footer />
        <BookingModal tier={booking} onClose={() => setBooking(null)} />
        <StickyBookBar page={page} />
        {transition > 0 && <PageTransition key={transition} />}
      </div>
    </LangContext.Provider>
  )
}
