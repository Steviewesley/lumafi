'use client'

import { useAccount, useBalance } from 'wagmi'
import { litvm } from '@/lib/litvm'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { createPublicClient, http, formatEther } from 'viem'

type Token = { symbol: string; name: string; address: string }

export default function Home() {
  const { address, isConnected, chainId } = useAccount()
  const [tokens, setTokens] = useState<Token[]>([])
  const [nativeBalance, setNativeBalance] = useState('0.0000')
  const [hideBalance, setHideBalance] = useState(false)

  const onLitVM = chainId === litvm.id
  const networkStatus = !isConnected ? 'Disconnected' : onLitVM ? 'LitVM LiteForge' : 'Wrong network'

  useEffect(() => {
    fetch('https://www.litvmswap.com/api/partner/tokens')
      .then(r => r.json())
      .then(data => setTokens((data.tokens || []).slice(0, 20)))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!address || !isConnected) return
    const client = createPublicClient({ chain: litvm, transport: http('https://rpc.testnet.liteforge.zeeve.net/') })
    client.getBalance({ address }).then(b => setNativeBalance(formatEther(b))).catch(() => {})
  }, [address, isConnected])

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F1629] to-[#0A0E1A] border border-cyan-500/20 p-8 md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
        <div className="relative">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">DeFi, made clearer.</h1>
          <p className="text-cyan-400 text-lg mt-3 font-medium">Your Intelligent DeFi Companion on LitVM</p>
          <p className="text-gray-400 text-sm mt-4 max-w-xl leading-relaxed">
            Understand tokens, swaps, and blockchain transactions with verified on-chain data and clear AI explanations.
          </p>
          {/* Testnet notice */}
      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-sm text-yellow-200">
        LumaFi is experimental and runs on LitVM LiteForge testnet. zkLTC here has no real value. Review every transaction in your wallet before signing.
      </div>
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

      {/* Token Ticker */}
      <div className="overflow-hidden rounded-xl border border-cyan-500/20 bg-[#0F1629]">
        <div className="px-4 py-2 text-xs text-gray-500 border-b border-cyan-500/10">Supported LitVM Tokens</div>
        <div className="flex gap-6 py-3 animate-marquee whitespace-nowrap">
          {tokens.map((t) => (
            <span key={t.address} className="text-sm text-gray-300">
              <span className="text-cyan-400 font-medium">{t.symbol}</span>
              <span className="text-gray-500 ml-1">{t.name}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Status + Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-500 uppercase">Wallet</p>
          <p className="text-lg font-semibold text-white mt-1">{isConnected ? `${address?.slice(0,6)}...${address?.slice(-4)}` : 'Not connected'}</p>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-xs text-gray-500">{isConnected ? (hideBalance ? '•••• zkLTC' : `${Number(nativeBalance).toFixed(4)} zkLTC`) : '—'}</p>
            {isConnected && <button onClick={() => setHideBalance(!hideBalance)} className="text-xs text-cyan-400">{hideBalance ? 'Show' : 'Hide'}</button>}
          </div>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-500 uppercase">Network</p>
          <p className="text-lg font-semibold text-white mt-1">{networkStatus}</p>
          <p className="text-xs text-gray-500 mt-1">Chain ID 4441</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-500 uppercase">Tokens</p>
          <p className="text-lg font-semibold text-white mt-1">{tokens.length}</p>
          <p className="text-xs text-gray-500 mt-1">From LitVMSwap</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-500 uppercase">Features</p>
          <p className="text-lg font-semibold text-white mt-1">4</p>
          <p className="text-xs text-gray-500 mt-1">Swap · Tokens · AI · Activity</p>
        </div>
      </div>

      
      {/* How it works */}
      <div>
        <h2 className="text-lg font-medium text-white mb-4">How LumaFi works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-cyan-400 text-sm font-medium">1. Connect</p>
            <p className="text-sm text-gray-400 mt-2">Connect your wallet to LitVM LiteForge. Your address and zkLTC balance appear on the dashboard.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-cyan-400 text-sm font-medium">2. Explore</p>
            <p className="text-sm text-gray-400 mt-2">Browse live tokens from LitVMSwap. See contract addresses, decimals, and ask the AI to explain any token.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-cyan-400 text-sm font-medium">3. Quote</p>
            <p className="text-sm text-gray-400 mt-2">Enter an amount and get a live quote. Review estimated output, minimum received, and fees before signing.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-cyan-400 text-sm font-medium">4. Understand</p>
            <p className="text-sm text-gray-400 mt-2">Ask the AI Assistant about the quote, tokens, or transaction details. Explanations use the data LumaFi already has.</p>
          </div>
        </div>
      </div>

      
      {/* FAQ */}
      <div>
        <h2 className="text-lg font-medium text-white mb-4">FAQ</h2>
        <div className="space-y-3">
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-sm font-medium text-white">What is LumaFi?</p>
            <p className="text-sm text-gray-400 mt-2">LumaFi is an AI-powered DeFi companion for LitVM. It helps you explore tokens, understand swap quotes, and get clear explanations of blockchain data before you sign anything.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-sm font-medium text-white">Does LumaFi execute swaps for me?</p>
            <p className="text-sm text-gray-400 mt-2">No. LumaFi prepares the transaction and explains it. You review and sign in your own wallet. LumaFi never holds your keys.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-sm font-medium text-white">Is this mainnet?</p>
            <p className="text-sm text-gray-400 mt-2">No. LumaFi currently runs on LitVM LiteForge testnet (Chain ID 4441). Use test zkLTC only. Do not send real funds.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-sm font-medium text-white">Where does the AI get its information?</p>
            <p className="text-sm text-gray-400 mt-2">From the live LitVMSwap token list, quote responses, and the transaction data LumaFi already has. It does not invent prices, liquidity, or balances.</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/swap" className="group"><div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5 hover:border-cyan-400/40 transition"><p className="text-white font-medium group-hover:text-cyan-400">Swap</p><p className="text-xs text-gray-500 mt-1">Quote and execute swaps</p></div></Link>
          <Link href="/tokens" className="group"><div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5 hover:border-cyan-400/40 transition"><p className="text-white font-medium group-hover:text-cyan-400">Token Intelligence</p><p className="text-xs text-gray-500 mt-1">Explore live LitVM tokens</p></div></Link>
          <Link href="/assistant" className="group"><div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5 hover:border-cyan-400/40 transition"><p className="text-white font-medium group-hover:text-cyan-400">AI Assistant</p><p className="text-xs text-gray-500 mt-1">Explain DeFi concepts</p></div></Link>
        </div>
      </div>

      {/* Ecosystem */}
      <div>
        <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">LitVM Ecosystem</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-xs text-cyan-400 uppercase">Infrastructure</p>
            <p className="text-white font-medium mt-1">Zeeve</p>
            <p className="text-xs text-gray-500 mt-1">RPC, explorer, and faucet provider for LiteForge</p>
            <a href="https://zeeve.io" target="_blank" rel="noopener" className="text-xs text-cyan-400 mt-2 inline-block">zeeve.io</a>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-xs text-cyan-400 uppercase">Infrastructure</p>
            <p className="text-white font-medium mt-1">Arbitrum Orbit</p>
            <p className="text-xs text-gray-500 mt-1">Execution framework for LitVM</p>
            <a href="https://arbitrum.io" target="_blank" rel="noopener" className="text-xs text-cyan-400 mt-2 inline-block">arbitrum.io</a>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-xs text-cyan-400 uppercase">Endorsement</p>
            <p className="text-white font-medium mt-1">Litecoin Foundation</p>
            <p className="text-xs text-gray-500 mt-1">Official community endorsement</p>
            <a href="https://litecoin.com" target="_blank" rel="noopener" className="text-xs text-cyan-400 mt-2 inline-block">litecoin.com</a>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-xs text-gray-500 uppercase">Listed on Testnet</p>
            <p className="text-white font-medium mt-1">LitVMSwap</p>
            <p className="text-xs text-gray-500 mt-1">Hybrid DEX and aggregator</p>
            <a href="https://www.litvmswap.com" target="_blank" rel="noopener" className="text-xs text-cyan-400 mt-2 inline-block">litvmswap.com</a>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-xs text-gray-500 uppercase">Listed on Testnet</p>
            <p className="text-white font-medium mt-1">Lester Labs</p>
            <p className="text-xs text-gray-500 mt-1">Token launch, locking, and vesting tools</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-xs text-gray-500 uppercase">Listed on Testnet</p>
            <p className="text-white font-medium mt-1">MidasPredict</p>
            <p className="text-xs text-gray-500 mt-1">Permissionless prediction markets</p>
          </div>
        </div>
        <p className="text-xs text-gray-600 mt-3">Ecosystem projects are listed on the LitVM testnet directory. Infrastructure partners are verified from official documentation.</p>
      </div>
    </div>
  )
}
