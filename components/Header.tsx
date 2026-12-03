'use client'

import WalletButton from './WalletButton'
import SocialConnect from './SocialConnect'

export default function Header() {
  return (
    <header className="h-16 relative z-40 border-b border-cyan-500/20 bg-[#0A0E1A]/80 backdrop-blur flex items-center justify-between px-6">
      <div className="text-sm text-gray-400 whitespace-nowrap">
        LitVM LiteForge · Chain ID 4441
      </div>
      <div className="flex items-center gap-5">
        <div className="w-[280px] flex justify-end">
          <SocialConnect />
        </div>
        <div className="w-[200px] flex justify-end">
          <WalletButton />
        </div>
      </div>
    </header>
  )
}
