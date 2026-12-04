'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Lang = 'en' | 'es' | 'fr' | 'zh' | 'ko' | 'ja'

const translations: Record<Lang, { copyright: string; tagline: string }> = {
  en: { copyright: '© 2026 LumaFi', tagline: 'DeFi on LitVM' },
  es: { copyright: '© 2026 LumaFi', tagline: 'DeFi en LitVM' },
  fr: { copyright: '© 2026 LumaFi', tagline: 'DeFi sur LitVM' },
  zh: { copyright: '© 2026 LumaFi', tagline: 'LitVM 上的 DeFi' },
  ko: { copyright: '© 2026 LumaFi', tagline: 'LitVM의 DeFi' },
  ja: { copyright: '© 2026 LumaFi', tagline: 'LitVM上のDeFi' },
}

const LanguageContext = createContext<{
  lang: Lang
  setLang: (l: Lang) => void
  t: (typeof translations)[Lang]
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = localStorage.getItem('lumafi-lang') as Lang | null
    if (saved && translations[saved]) setLangState(saved)
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('lumafi-lang', l)
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
