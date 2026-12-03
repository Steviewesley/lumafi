'use client'

import { useEffect, useState } from 'react'

type PoolInfo = {
  pair: string
  poolType: string
  note: string
}

export default function LiquidityPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const pools: PoolInfo[] = [
    {
      pair: 'zkLTC / ZKUSDC',
      poolType: 'V2 / V3',
      note: 'Route available via LitVMSwap aggregator',
    },
    {
      pair: 'zkLTC / ZKUSDT',
      poolType: 'V3',
      note: 'Token listed on LitVMSwap',
    },
    {
      pair: 'zkLTC / LETH',
      poolType: 'V3',
      note: 'Token listed on LitVMSwap',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold">Liquidity Explorer</h2>
        <p className="text-gray-400 mt-1">
          Pool overview based on LitVMSwap token and route data
        </p>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-sm rounded-lg p-4">
        Live pool reserves are not yet fetched. This page currently shows pairs that appear in the LitVMSwap token list and quote routes. Full on-chain reserve data will be added in Phase 3.
      </div>

      {loading ? (
        <div className="text-cyan-400 text-sm">Loading liquidity data...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pools.map((pool) => (
            <div
              key={pool.pair}
              className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{pool.pair}</h3>
                <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded">
                  {pool.poolType}
                </span>
              </div>
              <p className="text-sm text-gray-400 mt-3">{pool.note}</p>
              <p className="text-xs text-gray-500 mt-3">
                Status: Available for quoting via LitVMSwap
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
