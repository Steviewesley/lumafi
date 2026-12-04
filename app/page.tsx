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
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F1629] to-[#0A0E1A] border border-cyan-500/30 p-6 md:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/15 via-transparent to-transparent" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs text-cyan-400 font-medium">LitVM LiteForge • Chain ID 4441</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">DeFi, made clearer.</h1>
          <p className="text-cyan-400 text-base mt-2 font-medium">Your Intelligent DeFi Companion on LitVM</p>
          <p className="text-gray-300 text-sm mt-3 max-w-xl leading-relaxed">
            Live token data, swap quotes, and AI explanations grounded in actual blockchain information.
          </p>
          <div className="flex gap-3 mt-5">
            <Link href="/swap" className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg text-sm transition">
              Swap
            </Link>
            <Link href="/tokens" className="px-4 py-2 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 rounded-lg text-sm transition">
              Explore Tokens
            </Link>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-4">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Wallet</p>
          <p className="text-lg font-semibold text-white mt-1">
            {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Not connected'}
          </p>
          <p className="text-xs text-gray-500 mt-1">{onLitVM ? 'Connected to LitVM' : isConnected ? 'Wrong network' : 'Connect to continue'}</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Balance</p>
            {isConnected && (
              <button onClick={() => setHideBalance(!hideBalance)} className="text-xs text-cyan-400 hover:text-cyan-300">
                {hideBalance ? 'Show' : 'Hide'}
              </button>
            )}
          </div>
          <p className="text-lg font-semibold text-white mt-1">{balanceText}</p>
          <p className="text-xs text-gray-500 mt-1">Native zkLTC</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-4">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Network</p>
          <p className="text-lg font-semibold text-white mt-1">{onLitVM ? 'LitVM LiteForge' : '—'}</p>
          <p className="text-xs text-gray-500 mt-1">{onLitVM ? 'Testnet • 4441' : 'Switch to LitVM'}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Link href="/swap" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-4 transition group">
          <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">Swap</p>
          <p className="text-xs text-gray-300 mt-1.5">Live quote and transaction review before signing.</p>
        </Link>
        <Link href="/tokens" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-4 transition group">
          <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">Token Intelligence</p>
          <p className="text-xs text-gray-300 mt-1.5">Browse live tokens and ask the AI about any of them.</p>
        </Link>
        <Link href="/assistant" className="bg-[#0F1629] border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl p-4 transition group">
          <p className="text-cyan-400 text-sm font-medium group-hover:text-cyan-300">AI Assistant</p>
          <p className="text-xs text-gray-300 mt-1.5">Explain quotes, tokens, and transactions using real data.</p>
        </Link>
      </div>

      {/* What you can do */}
      <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
        <p className="text-sm font-medium text-white mb-3">What LumaFi can do</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-300">
          <p>• Live token list from LitVMSwap</p>
          <p>• Real-time swap quotes</p>
          <p>• AI explanations of quotes and tokens</p>
          <p>• Transaction review before signing</p>
          <p>• Exact-amount ERC-20 approvals</p>
          <p>• Wallet and network status</p>
        </div>
      </div>
    </div>
  )
}
