// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title ContractRegistry
 * @author Your Name
 * @notice A registry for tracking deployed contracts with metadata
 * @dev Uses role-based access control for contract registration
 * @custom:security-contact security@example.com
 */
contract ContractRegistry is AccessControl {
    /// @notice Role for entities that can register contracts
    bytes32 public constant REGISTRAR_ROLE = keccak256("REGISTRAR_ROLE");
    
    /// @notice Structure for contract registration data
    struct Registration {
        address addr;
        bytes32 kind;
        address factory;
        bytes32 salt;
        bytes32 initCodeHash;
        uint64 version;
        string label;
        string uri;
    }
    
    /// @notice Mapping from contract ID to registration data
    mapping(bytes32 => Registration) public byId;
    
    /// @notice Mapping from contract kind to array of addresses
    mapping(bytes32 => address[]) public byKind;
    
    /// @notice Mapping from contract kind to latest address
    mapping(bytes32 => address) public latestByKind;
    
    /// @notice Emitted when a contract is registered
    /// @param id The unique identifier for the registration
    /// @param addr The address of the registered contract
    /// @param kind The kind/type of the contract
    event Registered(bytes32 indexed id, address indexed addr, bytes32 indexed kind);

    /**
     * @notice Constructs the ContractRegistry
     * @dev Sets the timelock as the default admin
     * @param timelock The address that will have admin privileges
     */
    constructor(address timelock) {
        _grantRole(DEFAULT_ADMIN_ROLE, timelock);
    }

    /**
     * @notice Registers a new contract in the registry
     * @dev Only addresses with REGISTRAR_ROLE can register contracts
     * @param r The registration data for the contract
     * @return id The unique identifier for the registration
     */
    function register(Registration calldata r) external onlyRole(REGISTRAR_ROLE) returns (bytes32 id) {
        address a = r.addr;
        if (a == address(0)) revert("zero addr");
        id = keccak256(abi.encodePacked(a));
        if (byId[id].addr != address(0)) revert("exists");

        byId[id] = r;
        byKind[r.kind].push(a);
        latestByKind[r.kind] = a;
        
        emit Registered(id, a, r.kind);
    }
}
