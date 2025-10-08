import { expect } from "chai";
import { ethers } from "hardhat";

describe("Factory", function () {
  it("Should deploy contracts correctly", async function () {
    const Factory = await ethers.getContractFactory("Factory");
    const factory = await Factory.deploy();
    await factory.waitForDeployment();
    
    // Test deployment with simple contract initcode
    const initcode = "0x608060405234801561001057600080fd5b50600080fd5b6103f3806100256000396000f3fe608060405234801561001057600080fd5b50600436106100365760003560e01c8063c29855781461003b578063e1c7392a14610057575b600080fd5b610043610071565b60405161004e91906100a1565b60405180910390f35b61005f610077565b60405161006c91906100a1565b60405180910390f35b600080fd5b600080fd5b6000819050919050565b61009b81610088565b82525050565b60006020820190506100b66000830184610092565b9291505056fea2646970667358221220";
    
    const tx = await factory.deploy(initcode);
    const receipt = await tx.wait();
    
    const event = factory.interface.parseLog(receipt.logs[0]);
    const deployedAddress = event.args.addr;
    
    // Verify contract has code
    const code = await ethers.provider.getCode(deployedAddress);
    expect(code.length).to.be.greaterThan(100);
    expect(code).to.not.equal("0x");
  });
  
  it("Should revert on empty initcode", async function () {
    const Factory = await ethers.getContractFactory("Factory");
    const factory = await Factory.deploy();
    await factory.waitForDeployment();
    
    await expect(factory.deploy("0x")).to.be.revertedWith("EmptyInitcode()");
  });
});
