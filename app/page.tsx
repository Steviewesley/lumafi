'use client'

import { useAccount } from 'wagmi'
import { litvm } from '@/lib/litvm'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { createPublicClient, http, formatEther } from 'viem'

export default function Home() {
  const { address, isConnected, chainId } = useAccount()
  const [showBalance, setShowBalance] = useState(true)
  const [nativeBalance, setNativeBalance] = useState('0.0000')

  useEffect(() => {
    if (!address || !isConnected) return
    const client = createPublicClient({
      chain: litvm,
      transport: http('https://rpc.testnet.liteforge.zeeve.net/'),
    })
    client.getBalance({ address })
      .then(b => setNativeBalance(formatEther(b)))
      .catch(() => setNativeBalance('—'))
  }, [address, isConnected])

  const balanceText = isConnected
    ? (showBalance ? `${Number(nativeBalance).toFixed(4)} zkLTC` : '••••••')
    : '—'

  const onLitVM = chainId === litvm.id

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F1629] to-[#0A0E1A] border border-cyan-500/20 p-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
        <div className="relative">
          <p className="text-cyan-400 text-sm font-medium tracking-wide">LITVM DEFI COMPANION</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">LumaFi</h1>
          <p className="text-gray-400 mt-3 max-w-2xl text-lg">
            Understand tokens, swaps and blockchain transactions through verified data and clear AI explanations.
          </p>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Wallet</p>
          <p className="text-2xl font-semibold text-white mt-2">
            {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Not connected'}
          </p>
          <div className="flex items-center justify-between mt-4">
            <p className="text-cyan-400 font-medium">{balanceText}</p>
            {isConnected && (
              <button onClick={() => setShowBalance(!showBalance)} className="text-xs text-gray-500 hover:text-cyan-400">
                {showBalance ? 'Hide' : 'Show'}
              </button>
            )}
          </div>
        </div>

        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Network</p>
          <p className="text-2xl font-semibold text-white mt-2">{onLitVM ? 'LitVM LiteForge' : 'Wrong Network'}</p>
          <p className="text-sm text-gray-500 mt-1">Chain ID {chainId ?? '—'}</p>
        </div>

        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Data Source</p>
          <p className="text-2xl font-semibold text-white mt-2">LitVMSwap</p>
          <p className="text-sm text-gray-500 mt-1">Live token list & quotes</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-medium text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/swap" className="group bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400 hover:bg-cyan-500/5 transition">
            <p className="text-cyan-400 font-medium group-hover:text-cyan-300">Swap</p>
            <p className="text-sm text-gray-500 mt-1">Trade on LitVM</p>
          </Link>
          <Link href="/tokens" className="group bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400 hover:bg-cyan-500/5 transition">
            <p className="text-cyan-400 font-medium group-hover:text-cyan-300">Token Intelligence</p>
            <p className="text-sm text-gray-500 mt-1">Explore & understand tokens</p>
          </Link>
          <Link href="/assistant" className="group bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400 hover:bg-cyan-500/5 transition">
            <p className="text-cyan-400 font-medium group-hover:text-cyan-300">AI Assistant</p>
            <p className="text-sm text-gray-500 mt-1">Ask about DeFi</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
