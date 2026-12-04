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
    <aside
      className="w-64 border-r border-cyan-500/20 p-6 hidden md:block relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(10,14,26,0.75), rgba(10,14,26,0.92)), url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=800&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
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
          <p className="text-xs text-gray-300 mt-3">LitVM DeFi Companion</p>
        </div>
        <nav className="space-y-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-3 rounded-lg transition backdrop-blur-sm ${
                pathname === item.href
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-gray-200 hover:bg-white/10 hover:text-white'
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
