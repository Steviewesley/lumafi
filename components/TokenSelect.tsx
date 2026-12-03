'use client'

import { useState, useMemo } from 'react'

export type Token = {
  address: string
  symbol: string
  name: string
  decimals: number
  logoURI?: string
  isNative?: boolean
}

type Props = {
  tokens: Token[]
  selected: Token | null
  onSelect: (token: Token) => void
  excludeAddress?: string
  label: string
  balance?: string
}

export default function TokenSelect({ tokens, selected, onSelect, excludeAddress, label, balance }: Props) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return tokens
      .filter((t) => t.address !== excludeAddress)
      .filter(
        (t) =>
          t.symbol.toLowerCase().includes(q) ||
          t.name.toLowerCase().includes(q) ||
          t.address.toLowerCase().includes(q)
      )
  }, [tokens, search, excludeAddress])

  return (
    <div className="relative">
      <label className="text-xs text-gray-400">{label}</label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="mt-1 w-full flex items-center justify-between bg-[#0A0E1A] border border-cyan-500/30 rounded-lg px-3 py-2.5 text-left hover:border-cyan-400 transition"
      >
        {selected ? (
          <div className="flex items-center gap-2">
            {selected.logoURI && (
              <img
                src={selected.logoURI}
                alt=""
                className="w-6 h-6 rounded-full"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            )}
            <div>
              <div className="font-medium text-sm">{selected.symbol}</div>
              <div className="text-xs text-gray-500">{selected.name}</div>
            </div>
          </div>
        ) : (
          <span className="text-gray-500 text-sm">Select token</span>
        )}
        <span className="text-gray-400 text-xs">{open ? '▲' : '▼'}</span>
      </button>

      {balance && selected && (
        <div className="text-xs text-gray-500 mt-1 text-right">Balance: {balance}</div>
      )}

      {open && (
        <div className="absolute z-20 mt-1 w-full bg-[#0F1629] border border-cyan-500/30 rounded-lg shadow-xl max-h-64 overflow-hidden">
          <input
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or symbol..."
            className="w-full bg-[#0A0E1A] border-b border-cyan-500/20 px-3 py-2 text-sm focus:outline-none"
          />
          <div className="overflow-y-auto max-h-48">
            {filtered.length === 0 && (
              <div className="px-3 py-4 text-sm text-gray-500 text-center">No tokens found</div>
            )}
            {filtered.map((token) => (
              <button
                key={token.address}
                type="button"
                onClick={() => {
                  onSelect(token)
                  setOpen(false)
                  setSearch('')
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-cyan-500/10 text-left"
              >
                {token.logoURI && (
                  <img
                    src={token.logoURI}
                    alt=""
                    className="w-7 h-7 rounded-full"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{token.symbol}</div>
                  <div className="text-xs text-gray-500 truncate">{token.name}</div>
                </div>
                {token.isNative && (
                  <span className="text-xs bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded">Native</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
