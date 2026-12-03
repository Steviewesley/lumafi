'use client'

import { useEffect, useState } from 'react'

type Token = { symbol: string; name: string; address: string; logoURI?: string }

export default function LiquidityPage() {
  const [tokens, setTokens] = useState<Token[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://www.litvmswap.com/api/partner/tokens')
      .then(r => r.json())
      .then(data => {
        setTokens((data.tokens || []).slice(0, 15))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Liquidity</h1>
        <p className="text-gray-400 mt-1">Trading pairs available on LitVM</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-500 uppercase">Pairs</p>
          <p className="text-2xl font-semibold text-white mt-1">{tokens.length}</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-500 uppercase">Source</p>
          <p className="text-2xl font-semibold text-white mt-1">LitVMSwap</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-xs text-gray-500 uppercase">Status</p>
          <p className="text-2xl font-semibold text-cyan-400 mt-1">Live</p>
        </div>
      </div>

      <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4 text-sm text-yellow-200/80">
        Pool reserves and volume are not yet available from the API. Showing tokens that can be quoted via LitVMSwap.
      </div>

      {loading ? (
        <div className="text-cyan-400">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tokens.map((t) => (
            <div key={t.address} className="bg-[#0F1629] border border-cyan-500/15 rounded-xl p-5 hover:border-cyan-400/30 transition">
              <div className="flex items-center gap-3">
                {t.logoURI && <img src={t.logoURI} alt="" className="w-8 h-8 rounded-full" />}
                <div>
                  <p className="text-white font-medium">{t.symbol}</p>
                  <p className="text-xs text-gray-500">{t.name}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-between text-xs text-gray-500">
                <span>Available</span>
                <span className="text-cyan-400">Quote ready</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
