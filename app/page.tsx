'use client'

import { useAccount } from 'wagmi'
import { createPublicClient, http, formatEther } from 'viem'
import { useEffect, useState } from 'react'
import { litvm } from '@/lib/litvm'
import Link from 'next/link'

export default function Home() {
  const { address, isConnected, chainId } = useAccount()
  const [nativeBalance, setNativeBalance] = useState<string>('0.0000')
  useEffect(() => {
    if (!address || !isConnected) return
    const client = createPublicClient({ chain: litvm, transport: http('https://rpc.testnet.liteforge.zeeve.net/') })
    client.getBalance({ address }).then(b => setNativeBalance(formatEther(b))).catch((e) => console.error('Balance fetch error:', e))
  }, [address, isConnected])
  

  const onLitVM = chainId === litvm.id
  const networkStatus = !isConnected ? 'Disconnected' : onLitVM ? 'LitVM LiteForge' : 'Wrong network'
  const networkDetail = !isConnected ? 'Connect wallet' : onLitVM ? 'Chain ID 4441' : 'Switch to LitVM'
  const [hideBalance, setHideBalance] = useState(false)
  const balanceText = isConnected ? `${Number(nativeBalance).toFixed(4)} zkLTC` : '—'

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F1629] to-[#0A0E1A] border border-cyan-500/20 p-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight text-white">LumaFi</h1>
          <p className="text-cyan-400 text-lg mt-2 font-medium">Your Intelligent DeFi Companion on LitVM</p>
          <p className="text-gray-400 text-sm mt-4 max-w-xl leading-relaxed">
            Understand tokens, swaps, and blockchain transactions with verified on-chain data and clear AI explanations.
          </p>
        </div>
      </div>

      {/* Status row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Wallet</p>
          <p className="text-xl font-semibold text-white mt-2">
            {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Not connected'}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-xs text-gray-500">
              {isConnected ? (hideBalance ? '•••• zkLTC' : balanceText) : 'Connect to view'}
            </p>
            {isConnected && (
              <button onClick={() => setHideBalance(!hideBalance)} className="text-xs text-cyan-400 hover:text-cyan-300">
                {hideBalance ? 'Show' : 'Hide'}
              </button>
            )}
          </div>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Network</p>
          <p className="text-xl font-semibold text-white mt-2">{networkStatus}</p>
          <p className="text-xs text-gray-500 mt-1">{networkDetail}</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Data Source</p>
          <p className="text-xl font-semibold text-white mt-2">LitVMSwap API</p>
          <p className="text-xs text-gray-500 mt-1">Token list and quotes</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link href="/swap" className="group">
            <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/50 hover:bg-[#121a32] transition-all duration-200">
              <p className="text-white font-semibold group-hover:text-cyan-400 transition">Swap</p>
              <p className="text-xs text-gray-500 mt-2">Quote and execute swaps</p>
            </div>
          </Link>
          <Link href="/tokens" className="group">
            <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/50 hover:bg-[#121a32] transition-all duration-200">
              <p className="text-white font-semibold group-hover:text-cyan-400 transition">Token Intelligence</p>
              <p className="text-xs text-gray-500 mt-2">Explore live LitVM tokens</p>
            </div>
          </Link>
          <Link href="/assistant" className="group">
            <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/50 hover:bg-[#121a32] transition-all duration-200">
              <p className="text-white font-semibold group-hover:text-cyan-400 transition">AI Assistant</p>
              <p className="text-xs text-gray-500 mt-2">Explain DeFi concepts</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
