'use client'

import { useEffect, useState } from 'react'
import { useAccount } from 'wagmi'
import { getActivity, updateActivityStatus, type ActivityRecord } from '@/lib/activity'
import { litvm } from '@/lib/litvm'
import { createPublicClient, http } from 'viem'

const EXPLORER = 'https://explorer.testnet.liteforge.zeeve.net'

export default function ActivityPage() {
  const { address, isConnected } = useAccount()
  const [records, setRecords] = useState<ActivityRecord[]>([])

  const load = () => {
    if (address) setRecords(getActivity(address, litvm.id))
    else setRecords([])
  }

  useEffect(() => {
    load()
  }, [address])

  

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Activity</h1>
          <p className="text-gray-400 text-sm">Your transaction history on LitVM</p>
        </div>
        <button onClick={load} className="text-xs text-cyan-400 border border-cyan-500/30 px-3 py-1.5 rounded-lg">Refresh</button>
      </div>

      {!isConnected ? (
        <p className="text-yellow-400 text-sm">Connect your wallet to view activity.</p>
      ) : records.length === 0 ? (
        <div className="bg-[#0F1629] border border-cyan-500/30 rounded-xl p-12 text-center">
          <p className="text-gray-300">No recent activity</p>
          <p className="text-gray-500 text-sm mt-2">Your swaps will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map((r) => (
            <div key={r.hash} className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-white text-sm">
                    {r.fromAmount} {r.fromSymbol} → {r.toAmount} {r.toSymbol}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{new Date(r.timestamp).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    r.status === 'success' ? 'bg-green-500/20 text-green-400' :
                    r.status === 'failed' ? 'bg-red-500/20 text-red-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {r.status}
                  </span>
                  
                </div>
              </div>
              <a href={`${EXPLORER}/tx/${r.hash}`} target="_blank" rel="noopener noreferrer" className="text-cyan-400 text-xs underline mt-2 inline-block">
                View on Explorer
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
