'use client'

import { useAccount } from 'wagmi'
import { litvm } from '@/lib/litvm'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useLanguage } from '@/lib/language'
import { createPublicClient, http, formatEther } from 'viem'

export default function Home() {
  const { t } = useLanguage()
  const { address, isConnected, chainId } = useAccount()
  const [hideBalance, setHideBalance] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [nativeBalance, setNativeBalance] = useState('0.0000')

  useEffect(() => {
    setMounted(true)
  }, [])

  const onLitVM = isConnected && chainId === litvm.id

  useEffect(() => {
    if (!address || !isConnected) return
    const client = createPublicClient({
      chain: litvm,
      transport: http('https://rpc.testnet.liteforge.zeeve.net/'),
    })
    client
      .getBalance({ address })
      .then((b) => setNativeBalance(formatEther(b)))
      .catch(() => setNativeBalance('0.0000'))
  }, [address, isConnected])

  const balanceText = isConnected
    ? hideBalance
      ? '•••• zkLTC'
      : `${Number(nativeBalance).toFixed(4)} zkLTC`
    : '—'

  return (
    <div className="space-y-6">
      {/* Hero with atmospheric background */}
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 p-8 md:p-10 min-h-[280px] flex items-end"
           style={{
             backgroundImage: `linear-gradient(to bottom, rgba(10,14,26,0.3), rgba(10,14,26,0.85)), url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1600&q=80')`,
             backgroundSize: 'cover',
             backgroundPosition: 'center',
           }}>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur border border-cyan-500/30 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs text-cyan-300 font-medium">LitVM LiteForge • Chain ID 4441</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-lg">
            {t.heroTitle}
          </h1>
          <p className="text-cyan-200 text-base mt-3 font-medium">{t.heroSub}</p>
          <p className="text-gray-300 text-sm mt-3 max-w-lg leading-relaxed">
            {t.heroSub}
          </p>
          <div className="flex gap-3 mt-6">
            <Link href="/swap" className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg text-sm transition shadow-lg shadow-cyan-500/30">
              {t.swap}
            </Link>
            <Link href="/tokens" className="px-5 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white rounded-lg text-sm transition">
              {t.tokens}
            </Link>
          </div>
        </div>
      </div>

      {/* Status cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">{t.statusWallet}</p>
          <p className="text-xl font-semibold text-white mt-2" suppressHydrationWarning>
            {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : t.notConnected}
          </p>
          <p className="text-xs text-gray-500 mt-1" suppressHydrationWarning>{onLitVM ? 'Connected to LitVM' : isConnected ? t.wrongNetwork : 'Connect to continue'}</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-400 uppercase tracking-wider">{t.nativeBalance}</p>
            {mounted && isConnected && (
              <button onClick={() => setHideBalance(!hideBalance)} className="text-xs text-cyan-400 hover:text-cyan-300" suppressHydrationWarning>
                {hideBalance ? 'Show' : 'Hide'}
              </button>
            )}
          </div>
          <p className="text-xl font-semibold text-white mt-2" suppressHydrationWarning>{balanceText}</p>
          <p className="text-xs text-gray-500 mt-1" suppressHydrationWarning>Native zkLTC</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">{t.statusNetwork}</p>
          <p className="text-xl font-semibold text-white mt-2" suppressHydrationWarning>{onLitVM ? 'LitVM LiteForge' : '—'}</p>
          <p className="text-xs text-gray-500 mt-1" suppressHydrationWarning>{onLitVM ? 'Testnet • 4441' : 'Switch to LitVM'}</p>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/swap" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-5 transition group">
          <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">{t.swap}</p>
          <p className="text-sm text-gray-300 mt-2">{t.swapDesc}</p>
        </Link>
        <Link href="/tokens" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-5 transition group">
          <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">{t.tokenTitle}</p>
          <p className="text-sm text-gray-300 mt-2">{t.tokenDesc}</p>
        </Link>
        <Link href="/assistant" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-5 transition group">
          <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">{t.assistant}</p>
          <p className="text-sm text-gray-300 mt-2">{t.aiDesc}</p>
        </Link>
      </div>

      {/* Live data sources */}
      <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
        <p className="text-sm font-medium text-white mb-4">Live data sources</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-cyan-400 text-xs uppercase tracking-wider mb-1">Token list</p>
            <p className="text-gray-300">LitVMSwap partner API</p>
          </div>
          <div>
            <p className="text-cyan-400 text-xs uppercase tracking-wider mb-1">Quotes</p>
            <p className="text-gray-300">LitVMSwap quote endpoint</p>
          </div>
          <div>
            <p className="text-cyan-400 text-xs uppercase tracking-wider mb-1">Balances</p>
            <p className="text-gray-300">LitVM RPC (Chain ID 4441)</p>
          </div>
        </div>
      </div>

      {/* LitVM Ecosystem */}
      <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6">
        <p className="text-lg font-medium text-white mb-4">Built for the LitVM ecosystem</p>
        <p className="text-sm text-gray-300 leading-relaxed mb-5">
          LitVM is Litecoin’s Virtual Machine, designed to bring programmable smart contracts and DeFi to the Litecoin network. LumaFi is built specifically for LitVM users — not a generic multi-chain tool.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          <div>
            <p className="text-cyan-400 font-medium mb-1">Why LitVM</p>
            <p className="text-gray-400 leading-relaxed">Litecoin’s security and network effects, combined with EVM compatibility. Chain ID 4441 on the LiteForge testnet.</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium mb-1">What LumaFi adds</p>
            <p className="text-gray-400 leading-relaxed">Clear explanations of tokens, quotes, and transactions before you sign. Grounded in live LitVMSwap data.</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium mb-1">Native asset</p>
            <p className="text-gray-400 leading-relaxed">zkLTC is the gas token on LitVM. All swaps and approvals use the LitVM network.</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium mb-1">Testnet only</p>
            <p className="text-gray-400 leading-relaxed">LumaFi currently runs on LitVM LiteForge testnet. Use test zkLTC only. Do not send real funds.</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium mb-1">Get test zkLTC</p>
            <p className="text-gray-400 leading-relaxed">
              Official faucet: <a href="https://faucet.testnet.liteforge.zeeve.net/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">faucet.testnet.liteforge.zeeve.net</a>
            </p>
          </div>
        </div>
        <div className="mt-6 pt-5 border-t border-white/10">
          <p className="text-sm text-gray-300 mb-3">Other projects on LitVM</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="https://lithiumlend.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">
              Lithium (lending)
            </a>
            <a href="https://litvm.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">
              litvm.com
            </a>
            <a href="https://www.litvmswap.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">
              LitVMSwap
            </a>
            <a href="https://explorer.testnet.liteforge.zeeve.net" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">
              LiteForge Explorer
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
