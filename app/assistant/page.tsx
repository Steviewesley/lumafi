'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

type Message = { role: 'user' | 'assistant'; content: string }

const SUGGESTIONS = [
  'What is slippage?',
  'Explain this quote',
  'What am I approving?',
  'What is zkLTC?',
  'How does LitVMSwap work?',
]

function AssistantContent() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const searchParams = useSearchParams()

  useEffect(() => {
    setMessages([])
    const token = searchParams.get('tokenSymbol')
    const quote = searchParams.get('fromSymbol')
    if (token) {
      send('Explain this token using the available verified data. Include its name, symbol, address, decimals, and whether it is native or an ERC-20. Clearly label what is verified versus your interpretation.')
    } else if (quote) {
      send('Explain the current quote including the tokens, amounts, and minimum received if available.')
    }
  }, [searchParams.toString()])


  


  async function send(message: string) {
    if (!message.trim() || loading) return
    setError(null)
    setMessages((prev) => [...prev, { role: 'user', content: message }])
    setInput('')
    setLoading(true)

    try {
      const context = {
        chainId: searchParams.get('chainId') || 4441,
        selectedToken: searchParams.get('tokenSymbol') ? {
          symbol: searchParams.get('tokenSymbol'),
          name: searchParams.get('tokenName'),
          address: searchParams.get('tokenAddress'),
          decimals: Number(searchParams.get('tokenDecimals')),
          isNative: searchParams.get('tokenIsNative') === 'true',
        } : null,
        currentQuote: searchParams.get('fromSymbol')
          ? {
              fromToken: {
                symbol: searchParams.get('fromSymbol'),
                address: searchParams.get('fromAddress'),
              },
              toToken: {
                symbol: searchParams.get('toSymbol'),
                address: searchParams.get('toAddress'),
              },
              fromAmount: searchParams.get('fromAmount'),
              toAmount: searchParams.get('toAmount'),
              minReceived: searchParams.get('minReceived') || null,
              spender: searchParams.get('spender') || null,
            }
          : null,      }
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, context }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.details || data.error || 'Request failed')
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  
  

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-3xl mx-auto">
      <div>
        <h2 className="text-3xl font-semibold">AI Assistant</h2>
        <p className="text-gray-400 mt-1 text-sm">Grounded in LitVM and your current data</p>
      </div>

      <div className="flex-1 overflow-y-auto mt-4 space-y-4 pr-2">
        {messages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-sm">Ask about tokens, quotes, or DeFi concepts on LitVM.</p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs px-3 py-1.5 bg-[#0F1629] border border-cyan-500/30 rounded-full text-cyan-400 hover:bg-cyan-500/10"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-xl px-4 py-3 text-sm whitespace-pre-wrap ${
                m.role === 'user'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-[#0F1629] border border-cyan-500/20 text-gray-200'
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {loading && <div className="text-cyan-400 text-sm">Thinking...</div>}
        {error && <div className="text-red-400 text-sm">{error}</div>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="mt-4 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a quote, token, or DeFi concept..."
          className="flex-1 bg-[#0F1629] border border-cyan-500/30 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black font-medium rounded-lg"
        >
          Send
        </button>
      </form>
    </div>
  )
}


export default function AssistantPage() {
  return (
    <Suspense fallback={<div className="text-cyan-400 p-6">Loading assistant...</div>}>
      <AssistantContent />
    </Suspense>
  )
}
