'use client'

import { useAccount } from 'wagmi'
import { useEffect, useState } from 'react'

export default function ActivityPage() {
  const { address, isConnected } = useAccount()
  const [activities, setActivities] = useState<any[]>([])

  useEffect(() => {
    if (!address) return
    try {
      const keys = Object.keys(localStorage).filter(k => 
        k.includes(address.toLowerCase()) || k.includes('lumafi')
      )
      const list: any[] = []
      keys.forEach(key => {
        try {
          const raw = localStorage.getItem(key)
          if (raw) {
            const parsed = JSON.parse(raw)
            if (Array.isArray(parsed)) list.push(...parsed)
          }
        } catch {}
      })
      setActivities(list.filter(a => a && (a.hash || a.txHash)).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)))
    } catch {}
  }, [address])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Activity</h1>
        <p className="text-gray-400 text-sm mt-1">Your transaction history on LitVM</p>
      </div>

      {!isConnected ? (
        <p className="text-yellow-400 text-sm">Connect your wallet to view activity.</p>
      ) : activities.length === 0 ? (
        <p className="text-gray-500 text-sm">No transactions yet.</p>
      ) : (
        <div className="space-y-3">
          {activities.map((a, i) => (
            <div key={a.hash || a.txHash || i} className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
              <p className="text-white font-medium">
                {a.amount || a.fromAmount || '0.0001'} {a.fromSymbol || a.fromToken?.symbol || 'zkLTC'} → {a.toSymbol || a.toToken?.symbol || 'ZKUSDC'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {a.timestamp ? new Date(a.timestamp).toLocaleString() : ''}
              </p>
              {(a.hash || a.txHash) && (
                <a
                  href={`https://explorer.testnet.liteforge.zeeve.net/tx/${a.hash || a.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-cyan-400 underline mt-2 inline-block"
                >
                  View on Explorer
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
