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
        const list = (data.tokens || []).filter((t: any) =>
          t.address && t.symbol && t.name && typeof t.decimals === 'number'
        )
        setTokens(list)
      })
      .catch(() => setTokens([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = tokens.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.symbol.toLowerCase().includes(search.toLowerCase())
  )

  function copyAddress(addr: string) {
    navigator.clipboard.writeText(addr)
    setCopied(addr)
    setTimeout(() => setCopied(null), 1500)
  }

  function askAI(token: Token) {
    const params = new URLSearchParams({
      tokenSymbol: token.symbol,
      tokenName: token.name,
      tokenAddress: token.address,
      tokenDecimals: String(token.decimals),
      tokenIsNative: String(token.isNative),
      chainId: '4441',
    })
    router.push(`/assistant?${params.toString()}`)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold">Token Intelligence</h2>
        <p className="text-gray-400 mt-1 text-sm">LitVM · Chain ID 4441 · Live token list</p>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name or symbol..."
        className="w-full bg-[#0F1629] border border-cyan-500/30 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
      />

      {loading && <p className="text-cyan-400 text-sm">Loading tokens...</p>}

      <div className="grid gap-4">
        {filtered.map((token) => (
          <div key={token.address} className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {token.logoURI && (
                  <img src={token.logoURI} alt="" className="w-10 h-10 rounded-full" />
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{token.name}</p>
                    <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400">
                      {token.isNative ? 'Native' : 'ERC-20'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">{token.symbol}</p>
                </div>
              </div>
              <button
                onClick={() => askAI(token)}
                className="text-xs px-3 py-1.5 border border-cyan-500/40 text-cyan-400 rounded-lg hover:bg-cyan-500/10"
              >
                Ask AI
              </button>
            </div>

            <div className="mt-3 text-xs text-gray-400 space-y-1">
              <p>Decimals: {token.decimals}</p>
              {token.isNative ? (
                <p className="text-yellow-400/80">
                  Native gas token — no ordinary ERC-20 contract. Placeholder used by APIs: {NATIVE_PLACEHOLDER.slice(0, 10)}...
                </p>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="font-mono">{token.address.slice(0, 10)}...{token.address.slice(-6)}</span>
                  <button onClick={() => copyAddress(token.address)} className="text-cyan-400 hover:underline">
                    {copied === token.address ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`${EXPLORER}/address/${token.address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline"
                  >
                    Explorer
                  </a>
                </div>
              )}
              <p>
                Balance:{' '}
                {isConnected && token.isNative && nativeBalance
                  ? (Number(nativeBalance.value) / 10 ** nativeBalance.decimals).toFixed(4) + ' ' + token.symbol
                  : '--'}
              </p>
              <p className="text-gray-500">Price: Unavailable · Liquidity: Unavailable · Volume: Unavailable</p>
            </div>
          </div>
        ))}
      </div>

      {!loading && filtered.length === 0 && (
        <p className="text-gray-400 text-sm">No tokens match your search.</p>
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
