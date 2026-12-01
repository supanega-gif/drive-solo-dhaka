// App shell: language, which page is showing, and the booking form.
import { useEffect, useState } from 'react'
import type { Tier } from './config/site'
import { copy, type Lang } from './content/copy'
import { LangContext } from './i18n'
import { Header } from './components/Header'
import { BookingModal } from './components/BookingModal'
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
  useEffect(() => {
    const onHashChange = () => {
      setPage(currentPage())
      if (currentPage() !== 'home') scrollTo(0, 0)
      else requestAnimationFrame(scrollToSection)
    }
    addEventListener('hashchange', onHashChange)
    return () => removeEventListener('hashchange', onHashChange)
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
      </div>
    </LangContext.Provider>
  )
}
