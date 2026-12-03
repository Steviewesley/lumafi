# LumaFi

**Your Intelligent DeFi Companion on LitVM**

LumaFi is an AI-powered decentralized finance assistant built for the LitVM ecosystem. It helps users understand tokens, swaps, and blockchain transactions through verified on-chain data and clear explanations.

## Features

- Wallet connection (MetaMask, OKX, and other injected wallets)
- Live token explorer with LitVMSwap token list
- Swap quotes and execution on LitVM
- AI Assistant for DeFi explanations
- Activity tracking with LitVM explorer links
- Dark navy / cyan interface

## Technology Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Wagmi + Viem
- LitVMSwap Partner API
- Groq (AI provider)

## LitVM Testnet

- Network: LitVM LiteForge
- Chain ID: 4441
- Native Currency: zkLTC
- RPC: https://rpc.testnet.liteforge.zeeve.net/
- Explorer: https://explorer.testnet.liteforge.zeeve.net

## Local Setup

1. Clone the repository
2. Run `npm install`
3. Create a `.env.local` file with `GROQ_API_KEY=your_key_here`
4. Run `npm run dev`
5. Open http://localhost:3000

## Security

- API keys are kept server-side only
- No private keys or seed phrases are requested or stored
- Transaction signing always requires explicit wallet confirmation

## License

MIT
