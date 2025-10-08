import { expect } from "chai";
import { ethers } from "hardhat";

describe("ContractRegistry", function () {
  let registry: any;
  let deployer: any;
  let registrar: any;

  beforeEach(async function () {
    [deployer, registrar] = await ethers.getSigners();
    
    const ContractRegistry = await ethers.getContractFactory("ContractRegistry");
    registry = await ContractRegistry.deploy(deployer.address);
    await registry.waitForDeployment();
    
    // Grant registrar role
    await registry.grantRole(await registry.REGISTRAR_ROLE(), registrar.address);
  });

  it("Should register contracts", async function () {
    const registration = {
      addr: "0x1234567890123456789012345678901234567890",
      kind: ethers.keccak256(ethers.toUtf8Bytes("TOKEN")),
      factory: deployer.address,
      salt: ethers.ZeroHash,
      initCodeHash: ethers.keccak256("0x6080"),
      version: 1,
      label: "TestToken",
      uri: "https://example.com"
    };
    
    await expect(registry.connect(registrar).register(registration))
      .to.emit(registry, "Registered");
  });
  
  it("Should reject registration from non-registrar", async function () {
    const registration = {
      addr: "0x1234567890123456789012345678901234567890",
      kind: ethers.keccak256(ethers.toUtf8Bytes("TOKEN")),
      factory: deployer.address,
      salt: ethers.ZeroHash,
      initCodeHash: ethers.keccak256("0x6080"),
      version: 1,
      label: "TestToken",
      uri: "https://example.com"
    };
    
    await expect(registry.register(registration))
      .to.be.revertedWith("AccessControl: account");
  });
});
