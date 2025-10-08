import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mainnet, polygon, optimism, arbitrum, sepolia } from 'wagmi/chains'
import { http } from 'wagmi'

export const config = getDefaultConfig({
  appName: 'DAO dApp',
  projectId: import.meta.env.VITE_WALLETCONNECT_ID!,
  chains: [mainnet, polygon, optimism, arbitrum, sepolia],
  transports: {
    [mainnet.id]: http(import.meta.env.VITE_MAINNET_RPC!),
    [polygon.id]: http(import.meta.env.VITE_POLYGON_RPC!),
    [optimism.id]: http(import.meta.env.VITE_OPTIMISM_RPC!),
    [arbitrum.id]: http(import.meta.env.VITE_ARBITRUM_RPC!),
    [sepolia.id]: http(import.meta.env.VITE_SEPOLIA_RPC!)
  },
  ssr: false
})

// Enhanced configuration for factory patterns and multi-explorer support
export const enhancedConfig = {
  // Chain configuration
  chainId: import.meta.env.VITE_CHAIN_ID ? parseInt(import.meta.env.VITE_CHAIN_ID) : 11155111,
  
  // Factory and Registry contracts
  factory: {
    address: import.meta.env.VITE_FACTORY_ADDRESS,
    chainId: import.meta.env.VITE_FACTORY_CHAIN_ID ? parseInt(import.meta.env.VITE_FACTORY_CHAIN_ID) : 11155111,
    chainName: import.meta.env.VITE_FACTORY_CHAIN_NAME || 'Sepolia'
  },
  registry: {
    address: import.meta.env.VITE_REGISTRY_ADDRESS,
    chainId: import.meta.env.VITE_REGISTRY_CHAIN_ID ? parseInt(import.meta.env.VITE_REGISTRY_CHAIN_ID) : 11155111
  },
  
  // Block explorers
  explorers: {
    primary: import.meta.env.VITE_BLOCK_EXPLORER_URL || 'https://sepolia.etherscan.io',
    secondary: import.meta.env.VITE_BLOCKSCOUT_URL || 'https://eth-sepolia.blockscout.com'
  },
  
  // Tally integration
  tally: {
    apiUrl: import.meta.env.VITE_TALLY_API_URL || 'https://api.tally.xyz',
    apiKey: import.meta.env.VITE_TALLY_API_KEY
  },
  
  // Alchemy integration
  alchemy: {
    apiKey: import.meta.env.VITE_ALCHEMY_API_KEY
  },
  
  // Debug settings
  debug: import.meta.env.VITE_DEBUG === 'true',
  verboseLogging: import.meta.env.VITE_VERBOSE_LOGGING === 'true'
}
