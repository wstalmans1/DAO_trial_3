import { ethers } from "hardhat";

async function main() {
  const target = process.argv[2];
  const functionName = process.argv[3];
  const args = process.argv.slice(4);
  
  if (!target || !functionName) {
    console.log("Usage: pnpm generate-tally <target> <function> [args...]");
    console.log("Example: pnpm generate-tally 0x123... deploy 0x6080...");
    process.exit(1);
  }
  
  try {
    const contract = await ethers.getContractAt("Factory", target);
    const calldata = contract.interface.encodeFunctionData(functionName, args);
    
    console.log("=== Tally Proposal ===");
    console.log(`To: ${target}`);
    console.log(`Value: 0 ETH`);
    console.log(`Data: ${calldata}`);
  } catch (error: any) {
    console.error("Error generating calldata:", error.message);
  }
}
main().catch(console.error);
