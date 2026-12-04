'use client'

import { useAccount } from 'wagmi'
import { litvm } from '@/lib/litvm'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { createPublicClient, http, formatEther } from 'viem'

export default function Home() {
  const { address, isConnected, chainId } = useAccount()
  const [hideBalance, setHideBalance] = useState(false)
  const [nativeBalance, setNativeBalance] = useState('0.0000')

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
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0A0E1A] border border-cyan-500/20 p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span className="text-xs text-cyan-400 font-medium">LitVM LiteForge</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            DeFi, made<br />clearer.
          </h1>
          <p className="text-gray-400 text-sm mt-4 max-w-md leading-relaxed">
            Live token data, swap quotes, and AI explanations grounded in actual blockchain information.
          </p>
          <div className="flex gap-3 mt-6">
            <Link href="/swap" className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg text-sm transition shadow-lg shadow-cyan-500/20">
              Start Swap
            </Link>
            <Link href="/tokens" className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg text-sm transition">
              View Tokens
            </Link>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0F1629]/80 backdrop-blur border border-white/5 rounded-xl p-5">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">Wallet</p>
          <p className="text-lg font-medium text-white mt-2">
            {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Not connected'}
          </p>
          <p className="text-xs text-gray-500 mt-1">{onLitVM ? 'LitVM' : isConnected ? 'Wrong network' : '—'}</p>
        </div>
        <div className="bg-[#0F1629]/80 backdrop-blur border border-white/5 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Balance</p>
            {isConnected && (
              <button onClick={() => setHideBalance(!hideBalance)} className="text-[10px] text-cyan-400 hover:text-cyan-300 uppercase tracking-wider">
                {hideBalance ? 'Show' : 'Hide'}
              </button>
            )}
          </div>
          <p className="text-lg font-medium text-white mt-2">{balanceText}</p>
          <p className="text-xs text-gray-500 mt-1">zkLTC</p>
        </div>
        <div className="bg-[#0F1629]/80 backdrop-blur border border-white/5 rounded-xl p-5">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">Network</p>
          <p className="text-lg font-medium text-white mt-2">{onLitVM ? 'LiteForge' : '—'}</p>
          <p className="text-xs text-gray-500 mt-1">{onLitVM ? '4441' : 'Switch required'}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/swap" className="group bg-[#0F1629]/60 hover:bg-[#0F1629] border border-white/5 hover:border-cyan-500/30 rounded-xl p-5 transition">
          <p className="text-sm font-medium text-white group-hover:text-cyan-400 transition">Swap</p>
          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">Live quote and transaction review.</p>
        </Link>
        <Link href="/tokens" className="group bg-[#0F1629]/60 hover:bg-[#0F1629] border border-white/5 hover:border-cyan-500/30 rounded-xl p-5 transition">
          <p className="text-sm font-medium text-white group-hover:text-cyan-400 transition">Tokens</p>
          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">Live list and AI explanations.</p>
        </Link>
        <Link href="/assistant" className="group bg-[#0F1629]/60 hover:bg-[#0F1629] border border-white/5 hover:border-cyan-500/30 rounded-xl p-5 transition">
          <p className="text-sm font-medium text-white group-hover:text-cyan-400 transition">Assistant</p>
          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">Explain quotes and transactions.</p>
        </Link>
      </div>
    </div>
  )
}
