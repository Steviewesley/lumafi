'use client'

import { useState, useEffect } from 'react'
import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi'
import { litvm } from '@/lib/litvm'

export default function WalletButton() {
  const { address, isConnected, chainId, connector } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()
  const { switchChain } = useSwitchChain()
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return null
  if (isConnected && chainId !== litvm.id) {
    return (
      <button
        onClick={() => switchChain({ chainId: litvm.id })}
        className="px-4 py-2 bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 rounded-lg text-sm"
      >
        Switch to LitVM
      </button>
    )
  }

  if (isConnected) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400">{connector?.name}</span>
        <span className="text-sm text-cyan-400">
          {address?.slice(0, 6)}...{address?.slice(-4)}
        </span>
        <button
          onClick={() => disconnect()}
          className="px-3 py-1.5 text-xs border border-gray-600 rounded-lg hover:bg-white/5"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg text-sm"
      >
        Connect Wallet
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-[#0F1629] border border-cyan-500/30 rounded-lg shadow-lg z-[100] py-1">
          {connectors
          .filter((c, i, arr) => arr.findIndex(x => x.name === c.name) === i)
          .map((c) => (
            <button
              key={c.uid}
              onClick={() => {
                connect({ connector: c })
                setOpen(false)
              }}
              disabled={isPending}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-200 hover:bg-cyan-500/10 disabled:opacity-50"
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
