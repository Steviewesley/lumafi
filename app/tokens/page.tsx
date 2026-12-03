'use client'

import { useEffect, useState } from 'react'
import { useAccount, useBalance } from 'wagmi'
import { useRouter } from 'next/navigation'
import { litvm } from '@/lib/litvm'

type Token = {
  address: string
  symbol: string
  name: string
  decimals: number
  logoURI?: string
  isNative: boolean
}

const EXPLORER = 'https://explorer.testnet.liteforge.zeeve.net'
const NATIVE_PLACEHOLDER = '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'

export default function TokensPage() {
  const { address, isConnected } = useAccount()
  const router = useRouter()
  const [tokens, setTokens] = useState<Token[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)

  const { data: nativeBalance } = useBalance({
    address,
    chainId: litvm.id,
    query: { enabled: isConnected },
  })

  useEffect(() => {
    fetch('https://www.litvmswap.com/api/partner/tokens')
      .then((r) => r.json())
      .then((data) => {
        const list = (data.tokens || []).filter((t: any) => t.address && t.symbol)
        setTokens(list)
      })
      .catch(() => setTokens([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = tokens.filter((t) =>
    t.symbol.toLowerCase().includes(search.toLowerCase()) ||
    t.name.toLowerCase().includes(search.toLowerCase())
  )

  const copyAddress = (addr: string) => {
    navigator.clipboard.writeText(addr)
    setCopied(addr)
    setTimeout(() => setCopied(null), 1500)
  }

  const askAI = (token: Token) => {
    const params = new URLSearchParams({
      tokenSymbol: token.symbol,
      tokenName: token.name,
      tokenAddress: token.address,
      tokenDecimals: String(token.decimals),
      tokenIsNative: String(token.isNative),
      chainId: String(litvm.id),
    })
    router.push(`/assistant?${params.toString()}`)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Token Intelligence</h1>
          <input
            type="text"
            placeholder="Search tokens..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#0F1629] border border-cyan-500/30 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        {loading ? (
          <p className="text-cyan-400 text-sm">Loading tokens...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-500 text-sm">No tokens found.</p>
        ) : (
          filtered.map((token) => (
            <div key={token.address} className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {token.logoURI ? (
                    <img src={token.logoURI} alt="" className="w-8 h-8 rounded-full" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20" />
                  )}
                  <div>
                    <p className="font-medium text-white">{token.name}</p>
                    <p className="text-xs text-cyan-400">{token.symbol} {token.isNative ? 'Native' : 'ERC-20'}</p>
                  </div>
                </div>
                <button
                  onClick={() => askAI(token)}
                  className="px-3 py-1 text-xs border border-cyan-500/40 text-cyan-400 rounded-lg hover:bg-cyan-500/10"
                >
                  Ask AI
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-3">Decimals: {token.decimals}</p>
              <p className="text-xs text-gray-400 mt-1 font-mono">
                {token.isNative ? 'Native zkLTC (no contract address)' : token.address.slice(0, 10) + '...' + token.address.slice(-6)}
                {!token.isNative && (
                  <>
                    <button onClick={() => copyAddress(token.address)} className="ml-2 text-cyan-400">Copy</button>
                    <a href={`${EXPLORER}/address/${token.address}`} target="_blank" rel="noopener noreferrer" className="ml-2 text-cyan-400">Explorer</a>
                  </>
                )}
              </p>
              {copied === token.address && <p className="text-xs text-green-400 mt-1">Copied</p>}
              <p className="text-xs text-gray-500 mt-2">Price: Unavailable · Liquidity: Unavailable · Volume: Unavailable</p>
            </div>
          ))
        )}
      </div>

      <div className="hidden lg:block">
        <div className="sticky top-6 bg-[#0F1629] border border-cyan-500/20 rounded-2xl p-6 h-fit">
          <p className="text-xs text-cyan-400 uppercase tracking-wider">LitVM Network</p>
          <h3 className="text-lg font-semibold text-white mt-1">LiteForge Testnet</h3>
          <div className="mt-4 space-y-3 text-sm text-gray-400">
            <div className="flex justify-between"><span>Chain ID</span><span className="text-white">4441</span></div>
            <div className="flex justify-between"><span>Native</span><span className="text-white">zkLTC</span></div>
            <div className="flex justify-between"><span>Type</span><span className="text-white">Arbitrum Orbit</span></div>
          </div>
          <div className="mt-6 h-32 rounded-xl bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/10 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border-2 border-cyan-400/40 border-t-cyan-400 animate-spin" />
          </div>
          <p className="text-xs text-gray-600 mt-4 text-center">Live token list from LitVMSwap</p>
        </div>
      </div>
    </div>
  )
}
