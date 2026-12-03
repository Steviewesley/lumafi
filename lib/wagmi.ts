import { http, createConfig } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { litvm } from './litvm'

export const config = createConfig({
  chains: [litvm],
  connectors: [
    injected({ target: 'metaMask' }),
    injected(),
  ],
  transports: {
    [litvm.id]: http(),
  },
  multiInjectedProviderDiscovery: true,
})
