
'use client'

import { useLanguage } from '@/lib/language'

const langs = [
  { code: 'en' as const, label: 'English' },
  { code: 'es' as const, label: 'Español' },
  { code: 'fr' as const, label: 'Français' },
  { code: 'zh' as const, label: '简体中文' },
  { code: 'ko' as const, label: '한국어' },
  { code: 'ja' as const, label: '日本語' },
]

export default function Footer() {
  const { lang, setLang, t } = useLanguage()

  return (
    <footer className="border-t border-white/5 px-6 py-5 text-xs text-gray-500">
      <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-4">
        {langs.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            className={lang === l.code ? 'text-gray-200' : 'text-gray-400 hover:text-gray-300'}
          >
            {l.label}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span>{t.copyright}</span>
        <span className="text-gray-400">{t.tagline}</span>
      </div>
    </footer>
  )
}
