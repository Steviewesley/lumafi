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
    <aside className="w-64 bg-[#0F1629] border-r border-cyan-500/20 p-6 hidden md:block">
      <div className="mb-10">
        <Image
          src="/lumafi-logo.png"
          alt="LumaFi"
          width={208}
          height={64}
          className="w-full h-auto max-h-16"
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
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            {t[item.key]}{/* lang: {lang} */}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
