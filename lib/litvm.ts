import { defineChain } from 'viem'

export const litvm = defineChain({
  id: 4441,
  name: 'LitVM LiteForge',
  nativeCurrency: { name: 'zkLTC', symbol: 'zkLTC', decimals: 18 },
  rpcUrls: {
    default: {
      http: [
        'https://rpc.lite-node.com',
        'https://rpc-litvm.pro',
        'https://rpc.testnet.liteforge.zeeve.net/',
      ],
    },
  },
  blockExplorers: {
    default: {
      name: 'LiteForge Explorer',
      url: 'https://explorer.testnet.liteforge.zeeve.net',
    },
  },
  contracts: {
    multicall3: {
      address: '0xcA11bde05977b3631167028862bE2a173976CA11',
    },
  },
})
