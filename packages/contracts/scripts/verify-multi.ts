import { ethers } from "hardhat";

async function main() {
  const address = process.argv[2];
  if (!address) throw new Error("Address required");
  
  console.log(`Verifying contract at ${address}...`);
  
  // Try Etherscan first
  try {
    await hre.run("verify:verify", { address, network: "sepolia" });
    console.log("✅ Etherscan verified");
  } catch (e: any) {
    console.log("❌ Etherscan failed:", e.message);
  }
  
  // Try Blockscout
  try {
    await hre.run("verify:verify", { address, network: "sepolia-blockscout" });
    console.log("✅ Blockscout verified");
  } catch (e: any) {
    console.log("❌ Blockscout failed:", e.message);
  }
}
main().catch(console.error);
