import { ethers } from "hardhat";

async function main() {
  const address = process.argv[2];
  if (!address) throw new Error("Address required");
  
  console.log(`Debugging deployment at ${address}...`);
  
  const code = await ethers.provider.getCode(address);
  console.log("Runtime code length:", code.length);
  console.log("Code starts with:", code.slice(0, 20));
  
  if (code === "0x") {
    console.log("❌ Contract has no code - deployment failed");
  } else if (code.length < 100) {
    console.log("⚠️ Contract has minimal code - possible issue");
  } else {
    console.log("✅ Contract has proper bytecode");
  }
}
main().catch(console.error);
