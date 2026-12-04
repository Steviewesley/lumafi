'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/lib/language'
import Image from 'next/image'

const nav = [
  { key: 'overview' as const, href: '/' },
  { key: 'tokens' as const, href: '/tokens' },
  { key: 'liquidity' as const, href: '/liquidity' },
  { key: 'swap' as const, href: '/swap' },
  { key: 'assistant' as const, href: '/assistant' },
  { key: 'activity' as const, href: '/activity' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { t, lang } = useLanguage()

  return (
    <aside className="w-64 bg-gradient-to-b from-[#0F1629]/95 via-[#0c1220]/90 to-[#0a0e1a]/95 backdrop-blur-xl border-r border-cyan-500/20 p-6 hidden md:block relative overflow-hidden">
      {/* Crystal glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="relative z-10">
        <div className="mb-10">
          <Image
            src="/lumafi-logo.png"
            alt="LumaFi"
            width={208}
            height={80}
            className="w-full h-auto"
            priority
            quality={100}
          />
          <p className="text-xs text-gray-400 mt-3">LitVM DeFi Companion</p>
        </div>
        <nav className="space-y-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-3 rounded-lg transition ${
                pathname === item.href
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40 shadow-sm shadow-cyan-500/10'
                  : 'text-gray-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {t[item.key]}{/* lang: {lang} */}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}
