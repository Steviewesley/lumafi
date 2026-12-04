'use client'

import { useAccount, useBalance } from 'wagmi'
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
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F1629] to-[#0A0E1A] border border-cyan-500/30 p-8 md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/15 via-transparent to-transparent" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs text-cyan-400 font-medium">LitVM LiteForge • Chain ID 4441</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">DeFi, made clearer.</h1>
          <p className="text-cyan-400 text-lg mt-3 font-medium">Your Intelligent DeFi Companion on LitVM</p>
          <p className="text-gray-300 text-sm mt-4 max-w-xl leading-relaxed">
            Live token data, swap quotes, and AI explanations grounded in actual blockchain information.
          </p>
          <div className="flex gap-3 mt-6">
            <Link href="/swap" className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg text-sm transition">
              Swap
            </Link>
            <Link href="/tokens" className="px-5 py-2.5 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 rounded-lg text-sm transition">
              Explore Tokens
            </Link>
          </div>
        </div>
      </div>

      {/* Status cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Wallet</p>
          <p className="text-xl font-semibold text-white mt-2">
            {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Not connected'}
          </p>
          <p className="text-xs text-gray-500 mt-1">{onLitVM ? 'Connected to LitVM' : isConnected ? 'Wrong network' : 'Connect to continue'}</p>
        </div>

        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Balance</p>
            {isConnected && (
              <button onClick={() => setHideBalance(!hideBalance)} className="text-xs text-cyan-400 hover:text-cyan-300">
                {hideBalance ? 'Show' : 'Hide'}
              </button>
            )}
          </div>
          <p className="text-xl font-semibold text-white mt-2">{balanceText}</p>
          <p className="text-xs text-gray-500 mt-1">Native zkLTC</p>
        </div>

        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Network</p>
          <p className="text-xl font-semibold text-white mt-2">{onLitVM ? 'LitVM LiteForge' : '—'}</p>
          <p className="text-xs text-gray-500 mt-1">{onLitVM ? 'Testnet • 4441' : 'Switch to LitVM'}</p>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-medium text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/swap" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-5 transition group">
            <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">Swap</p>
            <p className="text-sm text-gray-300 mt-2">Get a live quote and review the transaction before signing.</p>
          </Link>
          <Link href="/tokens" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-5 transition group">
            <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">Token Intelligence</p>
            <p className="text-sm text-gray-300 mt-2">Browse live tokens and ask the AI about any of them.</p>
          </Link>
          <Link href="/assistant" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-5 transition group">
            <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">AI Assistant</p>
            <p className="text-sm text-gray-300 mt-2">Explain quotes, tokens, and transactions using real data.</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
