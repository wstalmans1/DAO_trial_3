import { resolve } from 'node:path'
import { config as loadEnv } from 'dotenv'
import type { HardhatUserConfig } from 'hardhat/config'

import '@nomicfoundation/hardhat-toolbox'
import '@typechain/hardhat'
import 'hardhat-deploy'
// import 'hardhat-docgen' // Temporarily disabled due to vue-loader dependency issue

loadEnv({ path: resolve(__dirname, '.env.hardhat.local') })

const privateKey = process.env.PRIVATE_KEY?.trim()
const mnemonic = process.env.MNEMONIC?.trim()
const accounts: any = privateKey ? [privateKey] : mnemonic ? { mnemonic } : undefined

// Enhanced configuration from environment variables
const verify = process.env.VERIFY === 'true'
const debug = process.env.DEBUG === 'true'
const gasPrice = process.env.GAS_PRICE ? parseInt(process.env.GAS_PRICE) : undefined
const gasLimit = process.env.GAS_LIMIT ? parseInt(process.env.GAS_LIMIT) : undefined

const config: HardhatUserConfig = {
  solidity: { 
    version: '0.8.28', 
    settings: { 
      optimizer: { enabled: true, runs: 200 },
      metadata: {
        bytecodeHash: "none"  // Critical for verification compatibility
      },
      outputSelection: {
        '*': {
          '*': ['*', 'evm.bytecode.object', 'evm.deployedBytecode.object', 'metadata']
        }
      }
    } 
  },
  defaultNetwork: 'hardhat',
  networks: {
    hardhat: {},
    ...(process.env.SEPOLIA_RPC ? { 
      sepolia: { 
        url: process.env.SEPOLIA_RPC!, 
        accounts,
        ...(gasPrice && { gasPrice }),
        ...(gasLimit && { gasLimit })
      } 
    } : {}),
    ...(process.env.MAINNET_RPC ? { 
      mainnet: { 
        url: process.env.MAINNET_RPC!, 
        accounts,
        ...(gasPrice && { gasPrice }),
        ...(gasLimit && { gasLimit })
      } 
    } : {}),
    ...(process.env.POLYGON_RPC ? { 
      polygon: { 
        url: process.env.POLYGON_RPC!, 
        accounts,
        ...(gasPrice && { gasPrice }),
        ...(gasLimit && { gasLimit })
      } 
    } : {}),
    ...(process.env.OPTIMISM_RPC ? { 
      optimism: { 
        url: process.env.OPTIMISM_RPC!, 
        accounts,
        ...(gasPrice && { gasPrice }),
        ...(gasLimit && { gasLimit })
      } 
    } : {}),
    ...(process.env.ARBITRUM_RPC ? { 
      arbitrum: { 
        url: process.env.ARBITRUM_RPC!, 
        accounts,
        ...(gasPrice && { gasPrice }),
        ...(gasLimit && { gasLimit })
      } 
    } : {})
  },
  namedAccounts: { deployer: { default: 0 } },
  gasReporter: { 
    enabled: process.env.REPORT_GAS === 'true',
    currency: 'USD',
    coinmarketcap: process.env.CMC_API_KEY,
    token: 'ETH',
    gasPrice: process.env.GAS_PRICE ? parseInt(process.env.GAS_PRICE) : 20
  },
  // docgen: { 
  //   outputDir: './docs', 
  //   pages: 'items', 
  //   collapseNewlines: true,
  //   clear: true,
  //   runOnCompile: true,
  //   only: ['contracts/'],
  //   except: ['contracts/test/', 'contracts/mocks/'],
  //   template: 'templates',
  //   theme: 'markdown'
  // },
  paths: {
    sources: resolve(__dirname, 'contracts'),
    tests: resolve(__dirname, 'test'),
    cache: resolve(__dirname, 'cache'),
    artifacts: resolve(__dirname, '../../apps/dao-dapp/src/contracts')
  },
  etherscan: { 
    apiKey: {
      mainnet: process.env.ETHERSCAN_API_KEY || '',
      sepolia: process.env.ETHERSCAN_API_KEY || '',
      "sepolia-blockscout": "dummy",
      polygon: process.env.POLYGONSCAN_KEY || '',
      optimism: process.env.OPT_ETHERSCAN_KEY || '',
      arbitrum: process.env.ARBISCAN_API_KEY || '',
    },
    customChains: [
      {
        network: "sepolia-blockscout",
        chainId: 11155111,
        urls: {
          apiURL: "https://eth-sepolia.blockscout.com/api",
          browserURL: "https://eth-sepolia.blockscout.com",
        },
      },
    ],
  }
}
export default config
