'use client'

import { useAccount } from 'wagmi'
import { useEffect, useState } from 'react'

type Activity = {
  hash: string
  fromSymbol?: string
  toSymbol?: string
  amount?: string
  timestamp?: number
}

export default function ActivityPage() {
  const { address, isConnected } = useAccount()
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(false)

  const loadActivity = () => {
    if (!address) return
    setLoading(true)
    try {
      // Try the key used by the current swap page
      const raw = localStorage.getItem(`lumafi_swaps_${address.toLowerCase()}`)
        || localStorage.getItem(`lumafi_activity_${address.toLowerCase()}`)
      const list = raw ? JSON.parse(raw) : []
      setActivities(Array.isArray(list) ? list : [])
    } catch {
      setActivities([])
    }
    setLoading(false)
  }

  useEffect(() => { loadActivity() }, [address])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Activity</h1>
          <p className="text-gray-400 text-sm mt-1">Your transaction history on LitVM</p>
        </div>
        <button
          onClick={loadActivity}
          disabled={loading || !isConnected}
          className="px-4 py-1.5 text-xs border border-cyan-500/40 text-cyan-400 rounded-lg hover:bg-cyan-500/10 disabled:opacity-50"
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {!isConnected ? (
        <p className="text-yellow-400 text-sm">Connect your wallet to view activity.</p>
      ) : activities.length === 0 ? (
        <p className="text-gray-500 text-sm">No transactions yet.</p>
      ) : (
        <div className="space-y-3">
          {activities.map((a, i) => (
            <div key={a.hash || i} className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
              <p className="text-white font-medium">
                {a.amount || '—'} {a.fromSymbol || ''} → {a.toSymbol || ''}
              </p>
              {a.timestamp && (
                <p className="text-xs text-gray-500 mt-1">{new Date(a.timestamp).toLocaleString()}</p>
              )}
              {a.hash && (
                <a
                  href={`https://explorer.testnet.liteforge.zeeve.net/tx/${a.hash}`}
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
