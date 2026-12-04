'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Lang = 'en' | 'es' | 'fr' | 'zh' | 'ko' | 'ja'

const translations: Record<Lang, { 
  copyright: string
  tagline: string
  overview: string
  tokens: string
  liquidity: string
  swap: string
  assistant: string
  activity: string
  connect: string
  connected: string
}> = {
  en: { copyright: '© 2026 LumaFi', tagline: 'DeFi on LitVM', overview: 'Overview', tokens: 'Tokens', liquidity: 'Liquidity', swap: 'Swap', assistant: 'AI Assistant', activity: 'Activity', connect: 'Connect Wallet', connected: 'Connected' },
  es: { copyright: '© 2026 LumaFi', tagline: 'DeFi en LitVM', overview: 'Resumen', tokens: 'Tokens', liquidity: 'Liquidez', swap: 'Intercambio', assistant: 'Asistente IA', activity: 'Actividad', connect: 'Conectar Wallet', connected: 'Conectado' },
  fr: { copyright: '© 2026 LumaFi', tagline: 'DeFi sur LitVM', overview: 'Aperçu', tokens: 'Jetons', liquidity: 'Liquidité', swap: 'Échange', assistant: 'Assistant IA', activity: 'Activité', connect: 'Connecter Wallet', connected: 'Connecté' },
  zh: { copyright: '© 2026 LumaFi', tagline: 'LitVM 上的 DeFi', overview: '概览', tokens: '代币', liquidity: '流动性', swap: '兑换', assistant: 'AI 助手', activity: '活动', connect: '连接钱包', connected: '已连接' },
  ko: { copyright: '© 2026 LumaFi', tagline: 'LitVM의 DeFi', overview: '개요', tokens: '토큰', liquidity: '유동성', swap: '스왑', assistant: 'AI 어시스턴트', activity: '활동', connect: '지갑 연결', connected: '연결됨' },
  ja: { copyright: '© 2026 LumaFi', tagline: 'LitVM上のDeFi', overview: '概要', tokens: 'トークン', liquidity: '流動性', swap: 'スワップ', assistant: 'AIアシスタント', activity: 'アクティビティ', connect: 'ウォレット接続', connected: '接続済み' },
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
