'use client'

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-white">How LumaFi works</h1>
        <p className="text-cyan-400 text-sm mt-2">Your intelligent DeFi companion on LitVM LiteForge.</p>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/40 rounded-xl p-4 text-sm text-yellow-300">
        LumaFi is experimental and runs on LitVM LiteForge testnet (Chain ID 4441). zkLTC here has no real value. Review every transaction in your wallet before signing.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-cyan-400 text-sm font-medium">1. Connect</p>
          <p className="text-sm text-gray-300 mt-2">Connect your wallet to LitVM LiteForge. Your address and zkLTC balance appear on the dashboard.</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-cyan-400 text-sm font-medium">2. Explore</p>
          <p className="text-sm text-gray-300 mt-2">Browse live tokens from LitVMSwap. See contract addresses and ask the AI to explain any token.</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-cyan-400 text-sm font-medium">3. Quote</p>
          <p className="text-sm text-gray-300 mt-2">Enter an amount and get a live quote. Review estimated output and minimum received before signing.</p>
        </div>
        <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
          <p className="text-cyan-400 text-sm font-medium">4. Understand</p>
          <p className="text-sm text-gray-300 mt-2">Ask the AI Assistant about the quote, tokens, or transaction details using the data LumaFi already has.</p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-medium text-white mb-4">FAQ</h2>
        <div className="space-y-3">
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-sm font-medium text-white">What is LumaFi?</p>
            <p className="text-sm text-gray-300 mt-2">LumaFi is an AI-powered DeFi companion for LitVM. It helps you explore tokens, understand swap quotes, and get clear explanations of blockchain data before you sign.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-sm font-medium text-white">Does LumaFi execute swaps for me?</p>
            <p className="text-sm text-gray-300 mt-2">No. LumaFi prepares the transaction and explains it. You review and sign in your own wallet.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-sm font-medium text-white">Is this mainnet?</p>
            <p className="text-sm text-gray-300 mt-2">No. LumaFi currently runs on LitVM LiteForge testnet. Use test zkLTC only.</p>
          </div>
          <div className="bg-[#0F1629] border border-cyan-500/20 rounded-xl p-5">
            <p className="text-sm font-medium text-white">Where does the AI get its information?</p>
            <p className="text-sm text-gray-300 mt-2">From the live LitVMSwap token list, quote responses, and transaction data LumaFi already has. It does not invent prices or balances.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
