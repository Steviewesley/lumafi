'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAccount, useSendTransaction, useWaitForTransactionReceipt, useBalance, useReadContract, useWriteContract } from 'wagmi'
import { litvm } from '@/lib/litvm'
import { saveActivity, updateActivityStatus } from '@/lib/activity'
import TokenSelect, { type Token } from '@/components/TokenSelect'
import { erc20Abi, parseUnits } from 'viem'


const TRUSTED_ROUTER = '0xF664B56933f3cF0d7d69982b5A8eC9101b80059D'

function validateTransaction(tx: any, expectedChainId: number, expectedTo: string) {
  const issues: string[] = []
  if (!tx) issues.push('No transaction data')
  if (tx?.chainId !== expectedChainId) issues.push(`Wrong chain ID: ${tx?.chainId}`)
  if (tx?.to?.toLowerCase() !== expectedTo.toLowerCase()) issues.push('Unexpected destination')
  if (!tx?.data || tx.data === '0x') issues.push('Missing or empty calldata')
  if (tx?.value && BigInt(tx.value) < 0n) issues.push('Invalid value')
  return issues
}

const TRUSTED_SPENDER = '0xF664B56933f3cF0d7d69982b5A8eC9101b80059D' as const
const EXPLORER = 'https://explorer.testnet.liteforge.zeeve.net'

type Quote = {
  fromToken: { symbol: string; address: string }
  toToken: { symbol: string; address: string }
  fromAmount: string
  toAmount: string
  exchangeRate: string
  spender?: string
}

type SwapResponse = {
  transaction: { to: string; data: string; value: string; chainId: number }
  estimate?: { fromAmount: string; toAmount: string; minAmountOut: string; partnerFeeBps: number }
  spender: string
}

export default function SwapPage() {
  const { address, isConnected, chainId, connector } = useAccount()
  const router = useRouter()
  const [tokens, setTokens] = useState<Token[]>([])
  const [fromToken, setFromToken] = useState<Token | null>(null)
  const [toToken, setToToken] = useState<Token | null>(null)
  const [amount, setAmount] = useState('')
  const [quote, setQuote] = useState<Quote | null>(null)
  const [swapData, setSwapData] = useState<SwapResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [tokensLoading, setTokensLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const [status, setStatus] = useState('')
  const [approvalHash, setApprovalHash] = useState<`0x${string}` | undefined>()
  const [swapHash, setSwapHash] = useState<`0x${string}` | undefined>()

  const isNative = fromToken?.isNative === true
  const isOnLitvm = chainId === litvm.id

  const { data: nativeBalance, isLoading: balanceLoading } = useBalance({
    address,
    chainId: litvm.id,
    query: { enabled: isConnected && isOnLitvm && isNative },
  })

  const amountWei = fromToken && amount && Number(amount) > 0
    ? parseUnits(amount, fromToken.decimals)
    : BigInt(0)

  const { data: allowance, refetch: refetchAllowance } = useReadContract({
    address: fromToken && !isNative ? (fromToken.address as `0x${string}`) : undefined,
    abi: erc20Abi,
    functionName: 'allowance',
    args: address && fromToken && !isNative ? [address, TRUSTED_SPENDER] : undefined,
    chainId: litvm.id,
    query: { enabled: !!address && !!fromToken && !isNative && isOnLitvm },
  })

  const needsApproval = !isNative && typeof allowance === 'bigint' && allowance < amountWei

  const { writeContract: writeApprove, data: approveTxHash, isPending: isApproving, error: approveError } = useWriteContract()
  const { isLoading: isApprovalConfirming, isSuccess: isApprovalSuccess } = useWaitForTransactionReceipt({ hash: approveTxHash })

  const { sendTransaction, data: swapTxHash, isPending: isSwapPending, error: swapError } = useSendTransaction()
  const { isLoading: isSwapConfirming, isSuccess: isSwapSuccess, isError: isSwapError } = useWaitForTransactionReceipt({ hash: swapTxHash })
  useEffect(() => {
    if (swapTxHash && fromToken && toToken) {
      saveSwap(swapTxHash, fromToken.symbol || '', toToken.symbol || '', amount)
    }
  }, [swapTxHash])
  useEffect(() => {
    if (swapTxHash && address && fromToken && toToken) {
      saveActivity({
        hash: swapTxHash,
        chainId: 4441,
        wallet: address,
        fromSymbol: fromToken.symbol || '—',
        toSymbol: toToken.symbol || '—',
        fromAmount: amount || '—',
        toAmount: '—',
        timestamp: Date.now(),
        status: 'pending',
      })
    }
  }, [swapTxHash])
  useEffect(() => {
    if (swapTxHash && isSwapSuccess) updateActivityStatus(swapTxHash, 'success')
    if (swapTxHash && isSwapError) updateActivityStatus(swapTxHash, 'failed')
  }, [isSwapSuccess, swapTxHash])
  useEffect(() => {
    if (swapTxHash && isSwapError) {
      updateActivityStatus(swapTxHash, 'failed')
    }
  }, [isSwapError, swapTxHash])

  useEffect(() => {
    if (isApprovalSuccess) {
      refetchAllowance()
      setStatus('Approval confirmed. You can now confirm the swap.')
      setSwapData(null) // Force rebuild after approval
    }
  }, [isApprovalSuccess, refetchAllowance])

  useEffect(() => {
    async function loadTokens() {
      try {
        const res = await fetch('https://www.litvmswap.com/api/partner/tokens', { cache: 'no-store' })
        const data = await res.json()
        const list: Token[] = data.tokens || []
        setTokens(list)
        const native = list.find((t) => t.isNative)
        const zkusdc = list.find((t) => t.symbol === 'ZKUSDC')
        if (native) setFromToken(native)
        if (zkusdc) setToToken(zkusdc)
      } catch {
        setError('Failed to load tokens')
      } finally {
        setTokensLoading(false)
      }
    }
    loadTokens()
  }, [])

  function switchTokens() {
    setFromToken(toToken)
    setToToken(fromToken)
    setQuote(null)
    setSwapData(null)
    setStatus('')
  }

  async function getQuote() {
    if (!fromToken || !toToken) {
      setError('Select both tokens')
      return
    }
    if (!amount || Number(amount) <= 0) {
      setError('Enter a valid amount')
      return
    }
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Enter a valid amount greater than 0')
      return
    }
    setLoading(true)
    setError(null)
    setQuote(null)
    setSwapData(null)
    setStatus('')
    try {
      const params = new URLSearchParams({
        fromToken: fromToken.address,
        toToken: toToken.address,
        amount,
        partnerFeeBps: '0',
      })
      const res = await fetch(`https://www.litvmswap.com/api/partner/quote?${params}`)
      const data = await res.json()
      if (!res.ok || data.error) throw new Error(data.error || 'Quote failed')
      setQuote(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  async function buildSwap() {
    if (!isConnected || !address || !fromToken || !toToken) {
      setError('Connect wallet and select tokens')
      return
    }
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Enter a valid amount greater than 0')
      return
    }
    setLoading(true)
    setError(null)
    setStatus('Building transaction...')
    try {
      const res = await fetch('https://www.litvmswap.com/api/partner/swap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromToken: fromToken.address,
          toToken: toToken.address,
          amount,
          userAddress: address,
          slippage: 0.5,
          partnerFeeBps: 0,
        }),
      })
      const data = await res.json()
      if (!res.ok || data.error) throw new Error(data.error || 'Build failed')

      // Validate
      if (data.transaction?.chainId !== 4441) throw new Error('Invalid chain ID in transaction')
      if (data.transaction?.to?.toLowerCase() !== TRUSTED_SPENDER.toLowerCase()) throw new Error('Unexpected transaction destination')
      if (data.spender?.toLowerCase() !== TRUSTED_SPENDER.toLowerCase()) throw new Error('Unexpected spender')

      setSwapData(data)
      setStatus('Transaction ready. Review and confirm.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  function handleApprove() {
    if (!fromToken || !address || isNative) return
    setError(null)
    setStatus('Opening wallet for approval...')
    writeApprove({
      address: fromToken.address as `0x${string}`,
      abi: erc20Abi,
      functionName: 'approve',
      args: [TRUSTED_SPENDER, amountWei],
      chainId: litvm.id,
    })
  }

  function handleConfirmSwap() {
    if (!swapData?.transaction) return
    setError(null)
    setStatus('Opening wallet for swap...')
    sendTransaction({ connector,
      to: swapData.transaction.to as `0x${string}`,
      data: swapData.transaction.data as `0x${string}`,
      value: BigInt(swapData.transaction.value || '0'),
      chainId: litvm.id,
    })
  }

  let balanceDisplay: string | undefined
  if (!isNative) {
    balanceDisplay = '--'
  } else if (balanceLoading) {
    balanceDisplay = '...'
  } else if (nativeBalance && typeof nativeBalance.value === 'bigint') {
    const formatted = Number(nativeBalance.value) / Math.pow(10, nativeBalance.decimals ?? 18)
    balanceDisplay = Number.isFinite(formatted) ? formatted.toFixed(4) + ' zkLTC' : '--'
  } else {
    balanceDisplay = '--'
  }

  const isBusy = loading || isApproving || isApprovalConfirming || isSwapPending || isSwapConfirming

  if (!mounted) return <div className="text-cyan-400 p-6">Loading...</div>
  return (
    <div className="space-y-3 max-w-xl mx-auto px-4">
      <div>
        <h2 className="text-3xl font-semibold">Swap</h2>
        <p className="text-gray-400 mt-1">Live quote and swap on LitVM</p>
      </div>

      {!isConnected && (
        <div className="text-yellow-400 text-sm bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
          Connect your wallet to swap.
        </div>
      )}
      {isConnected && !isOnLitvm && (
        <div className="text-yellow-400 text-sm bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
          Switch to LitVM (Chain ID 4441).
        </div>
      )}

      <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 space-y-3">
        {tokensLoading ? (
          <div className="text-cyan-400 text-sm text-white">Loading tokens...</div>
        ) : (
          <>
            <TokenSelect
              tokens={tokens}
              selected={fromToken}
              onSelect={(t) => { setFromToken(t); setQuote(null); setSwapData(null) }}
              excludeAddress={toToken?.address}
              label="From"
              balance={balanceDisplay}
            />
            <div className="flex justify-center">
              <button type="button" onClick={switchTokens} className="w-10 h-10 rounded-full bg-[#0A0E1A] border border-cyan-500/30 hover:border-cyan-400 flex items-center justify-center text-cyan-400">↕</button>
          {swapTxHash && (
            <p className="text-center mt-2">
              <a href={`https://explorer.testnet.liteforge.zeeve.net/tx/${swapTxHash}`} target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline text-sm">View on Explorer</a>
            </p>
          )}

            </div>
            <TokenSelect
              tokens={tokens}
              selected={toToken}
              onSelect={(t) => { setToToken(t); setQuote(null); setSwapData(null) }}
              excludeAddress={fromToken?.address}
              label="To"
            />
            <div>
              <label className="text-xs text-gray-400">Amount</label>
              <input
                value={amount}
                onChange={(e) => { setAmount(e.target.value); setQuote(null); setSwapData(null) }}
                className="w-full mt-1 bg-[#0A0E1A] border border-cyan-500/30 rounded-lg px-3 py-2.5 text-sm text-white"
                placeholder="0.0"
              />
            </div>
            <button onClick={getQuote} disabled={isBusy || !fromToken || !toToken} className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black font-medium rounded-lg">
              {loading ? 'Loading...' : 'Get Quote'}
            </button>
          </>
        )}
      </div>

      {error && <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-lg p-4">{error}</div>}
      {status && <div className="text-cyan-400 text-sm text-white">{status}</div>}
      {approveError && <div className="text-red-400 text-sm text-white">Approval rejected or failed: {approveError.message}</div>}
      {swapError && <div className="text-red-400 text-sm text-white">Swap rejected or failed: {swapError.message}</div>}

      {quote && (
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 space-y-3">
          <h3 className="text-lg font-medium text-cyan-400">Quote Result</h3>
          <div className="text-sm space-y-1">
            <p><span className="text-gray-400">You pay: {amount} {fromToken?.symbol} {amount} {fromToken?.symbol || ""} {amount} {fromToken?.symbol || ""}</span> {quote.fromAmount} {quote.fromToken.symbol}</p>
            <p><span className="text-gray-400">You receive:</span> <span className="text-cyan-400">{quote.toAmount} {quote.toToken.symbol}</span></p>
          </div>
          
          <button
            onClick={() => {
              const params = new URLSearchParams({
                fromSymbol: quote.fromToken.symbol,
                toSymbol: quote.toToken.symbol,
                fromAmount: quote.fromAmount,
                toAmount: quote.toAmount,
                fromAddress: quote.fromToken.address,
                toAddress: quote.toToken.address,
                minReceived: swapData?.estimate?.minAmountOut || '',
                spender: swapData?.spender || quote.spender || '',
                chainId: '4441',
              })
              router.push(`/assistant?${params.toString()}`)
            }}
            className="w-full mt-2 py-2 text-sm border border-cyan-500/40 text-cyan-400 rounded-lg hover:bg-cyan-500/10"
          >
            Ask LumaFi AI about this quote
          </button>

          <button onClick={buildSwap} disabled={isBusy || !isConnected} className="w-full mt-4 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium rounded-lg">
            Build Swap Transaction
          </button>
        </div>
      )}

      {swapData && (
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-6 space-y-3">
          <h3 className="text-lg font-medium text-cyan-400">Ready to Confirm</h3>
          <div className="text-sm space-y-1">
            <p><span className="text-gray-400">Minimum received:</span> <span className="text-cyan-400">{swapData.estimate?.minAmountOut ?? '--'} {toToken?.symbol}</span></p>
            <p className="text-xs text-gray-500">Destination: {swapData.transaction.to.slice(0, 8)}...{swapData.transaction.to.slice(-6)}</p>
          </div>

          {needsApproval && !isApprovalSuccess && (
            <button onClick={handleApprove} disabled={isBusy} className="w-full py-3 bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 text-white font-medium rounded-lg">
              {isApproving || isApprovalConfirming ? 'Approving...' : `Approve ${fromToken?.symbol}`}
            </button>)}

          {(!needsApproval || isApprovalSuccess) && (
            <button onClick={handleConfirmSwap} disabled={isBusy} className="w-full py-3 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-medium rounded-lg">
              {isSwapPending || isSwapConfirming ? 'Confirming Swap...' : 'Confirm Swap'}
            </button>
          )}

          {isSwapSuccess && swapTxHash && (
            <p className="text-sm text-green-400 text-center">
              Swap successful!{' '}
              <a href={`${EXPLORER}/tx/${swapTxHash}`} target="_blank" rel="noopener noreferrer" className="underline">
                View on explorer
              </a>
            </p>
          )}
        </div>
      )}
    </div>
  )
}
