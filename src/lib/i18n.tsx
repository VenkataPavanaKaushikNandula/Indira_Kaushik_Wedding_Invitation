/**
 * English / Telugu switch. The choice is remembered on the guest's phone,
 * and ?lang=te in the link opens the invitation straight in Telugu.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'te'

const KEY = 'invite-lang'

function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    // Always opens in English; only a ?lang=te link opens straight in Telugu.
    if (q === 'te' || q === 'en') return q
  } catch {
    /* private mode: fall through */
  }
  return 'en'
}

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.classList.toggle('is-te', lang === 'te')
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

/** t(english, telugu): the line in the chosen language (falls back to English if the Telugu is empty) */
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  const isTe = lang === 'te'
  const t = (en: string, te?: string) => (isTe && te && te.trim() ? te : en)
  /** same, for lists such as address lines */
  const tl = (en: string[], te?: string[]) => (isTe && te && te.some((s) => s.trim()) ? te : en).filter((s) => s.trim())
  return { lang, setLang, isTe, t, tl }
}
