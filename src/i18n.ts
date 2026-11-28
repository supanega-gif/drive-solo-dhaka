// The current language, shared with every component. The provider is in App.tsx.
import { createContext, useContext } from 'react'
import { copy, type Copy, type Lang } from './content/copy'

type LangState = { lang: Lang; c: Copy; setLang: (l: Lang) => void }

export const LangContext = createContext<LangState>({ lang: 'en', c: copy.en, setLang: () => {} })

/** `c` is the text for the current language, e.g. `c.hero.h1`. */
export const useLang = () => useContext(LangContext)
