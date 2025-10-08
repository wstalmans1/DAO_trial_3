# DApp Setup (Rookie-friendly)

**Frontend**: Vite + React 18 + RainbowKit v2 + wagmi v2 + viem + TanStack Query v5 + Tailwind v3  
**Contracts**: Hardhat v2 + @nomicfoundation/hardhat-toolbox (ethers v6), OpenZeppelin, TypeChain, hardhat-deploy  
**DX**: Foundry (Forge/Anvil), gas-reporter, contract-sizer, docgen, Solhint/Prettier, Husky  
**Documentation**: Comprehensive NatSpec support with linting, validation, and auto-generation  
**CI**: GitHub Actions

## 1) First-time setup
```bash
bash setup.sh
```

Fill envs:

* `apps/dao-dapp/.env.local`: Enhanced frontend configuration including `VITE_WALLETCONNECT_ID`, RPCs, factory/registry addresses, Tally integration, and debugging options
* `packages/contracts/.env.hardhat.local`: Enhanced DApp development configuration including `PRIVATE_KEY` or `MNEMONIC`, RPCs, multi-explorer API keys, factory/registry configuration, and Tally integration

Optional speedups:

```bash
pnpm approve-builds
# select: bufferutil, utf-8-validate, keccak, secp256k1
```

## 2) Everyday commands

Frontend:

```bash
pnpm web:dev
```

Local chain:

```bash
pnpm anvil:start   # stop: pnpm anvil:stop
```

Contracts (Hardhat):

```bash
pnpm contracts:compile
pnpm contracts:test
pnpm contracts:deploy
pnpm contracts:verify        # Basic verification
pnpm contracts:verify:multi  # Try both Etherscan and Blockscout
pnpm contracts:verify:stdjson # Use Standard JSON for complex contracts
pnpm contracts:debug         # Debug deployment issues
pnpm contracts:tally         # Generate Tally proposal calldata
pnpm contracts:docs          # Generate documentation from NatSpec
pnpm contracts:lint:natspec  # Lint NatSpec documentation
```

Contracts (Foundry):

```bash
pnpm forge:test
pnpm forge:fmt
pnpm foundry:update
```

## 3) Factory Pattern (Real-world tested)

The setup includes a production-ready Factory contract:

```solidity
// packages/contracts/contracts/Factory.sol
contract Factory {
    function deploy(bytes calldata initcode) external payable returns (address addr) {
        // Optimized assembly for gas-efficient deployment
        assembly {
            let ptr := mload(0x40)
            let len := initcode.length
            let off := initcode.offset
            calldatacopy(ptr, off, len)
            addr := create(callvalue(), ptr, len)
        }
    }
}
```

Deploy via Factory:

```bash
# Get initcode for your contract
pnpm contracts:compile

# Deploy via factory (using Tally)
pnpm contracts:tally <factory-address> deploy <initcode>
```

## 4) Multi-Explorer Verification

Handle verification issues with multiple strategies:

```bash
# Try both Etherscan and Blockscout
pnpm contracts:verify:multi 0x123...

# Use Standard JSON for complex contracts
pnpm contracts:verify:stdjson 0x123... YourContract

# Debug deployment issues
pnpm contracts:debug 0x123...
```

## 5) Contract Registry

Track deployed contracts with metadata:

```solidity
// Register a contract
registry.register({
  addr: deployedAddress,
  kind: keccak256("TOKEN"),
  factory: factoryAddress,
  salt: bytes32(0),
  initCodeHash: keccak256(initcode),
  version: 1,
  label: "MyToken",
  uri: "https://example.com"
});
```

## 6) Example contract (OpenZeppelin)

Create `packages/contracts/contracts/MyToken.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
contract MyToken is ERC20 {
  constructor() ERC20("MyToken","MTK") { _mint(msg.sender, 1_000_000 ether); }
}
```

Deploy (create `packages/contracts/deploy/01_mytoken.ts`):

```ts
import type { DeployFunction } from 'hardhat-deploy/types'
const func: DeployFunction = async ({ deployments, getNamedAccounts }) => {
  const { deploy } = deployments; const { deployer } = await getNamedAccounts();
  await deploy('MyToken', { from: deployer, args: [], log: true });
}
export default func; func.tags = ['MyToken'];
```

Run:

```bash
pnpm contracts:compile
pnpm --filter contracts exec hardhat deploy --network sepolia --tags MyToken
```

Artifacts (ABIs) appear in `apps/dao-dapp/src/contracts/`.

## 7) NatSpec Documentation

This setup includes comprehensive NatSpec support:

### Features:
- **NatSpec Linting**: Solhint rules enforce proper documentation format
- **Auto-generation**: Documentation generated automatically on compile
- **Validation**: NatSpec comments are validated during development
- **Formatting**: Prettier ensures consistent NatSpec formatting

### Commands:
```bash
pnpm contracts:docs          # Generate HTML documentation
pnpm contracts:lint:natspec  # Check NatSpec compliance
```

### NatSpec Tags Supported:
- `@title` - Contract/function title
- `@notice` - User-facing description
- `@dev` - Developer notes
- `@param` - Parameter descriptions
- `@return` - Return value descriptions
- `@author` - Author information
- `@custom:*` - Custom tags

### Example:
See `packages/contracts/contracts/ExampleToken.sol` for a comprehensive example.

Documentation is generated into `packages/contracts/docs` on compile.
