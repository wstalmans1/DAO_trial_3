// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/**
 * @title Factory
 * @author Your Name
 * @notice A factory contract for deploying other contracts via CREATE opcode
 * @dev Uses optimized assembly for gas-efficient contract deployment
 * @custom:security-contact security@example.com
 */
contract Factory {
    /// @notice Emitted when a contract is deployed
    /// @param addr The address of the deployed contract
    /// @param value The ETH value sent during deployment
    event Deployed(address indexed addr, uint256 value);
    
    /// @notice Error thrown when initcode is empty
    error EmptyInitcode();
    
    /// @notice Error thrown when deployment fails
    error DeployFailed();

    /**
     * @notice Deploys a contract from raw initcode
     * @dev Uses assembly for gas-efficient deployment with proper calldatacopy
     * @param initcode The bytecode and constructor arguments for the contract to deploy
     * @return addr The address of the deployed contract
     */
    function deploy(bytes calldata initcode) external payable returns (address addr) {
        if (initcode.length == 0) revert EmptyInitcode();
        
        assembly {
            let ptr := mload(0x40)
            let len := initcode.length
            let off := initcode.offset
            calldatacopy(ptr, off, len)
            addr := create(callvalue(), ptr, len)
        }
        
        if (addr == address(0)) revert DeployFailed();
        emit Deployed(addr, msg.value);
    }
}
