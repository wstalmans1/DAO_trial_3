import { ethers } from "hardhat";
import fs from "fs";

async function main() {
  const address = process.argv[2];
  const contractName = process.argv[3] || "YourContract";
  
  if (!address) throw new Error("Address required");
  
  console.log(`Verifying ${contractName} at ${address} using Standard JSON...`);
  
  // Get build-info for exact compiler settings
  const buildInfoFiles = fs.readdirSync("./artifacts/build-info");
  const buildInfo = buildInfoFiles.find(f => {
    const content = fs.readFileSync(`./artifacts/build-info/${f}`, 'utf8');
    return content.includes(contractName);
  });
  
  if (!buildInfo) throw new Error("Build info not found");
  
  const input = JSON.parse(fs.readFileSync(`./artifacts/build-info/${buildInfo}`, 'utf8')).input;
  
  // Submit to Etherscan
  const formData = new URLSearchParams();
  formData.append("apikey", process.env.ETHERSCAN_API_KEY!);
  formData.append("module", "contract");
  formData.append("action", "verifysourcecode");
  formData.append("contractaddress", address);
  formData.append("sourceCode", JSON.stringify(input));
  formData.append("codeformat", "solidity-standard-json-input");
  formData.append("contractname", contractName);
  formData.append("compilerversion", input.solcLongVersion);
  
  const response = await fetch("https://api-sepolia.etherscan.io/api", {
    method: "POST",
    body: formData,
  });
  
  const result = await response.json();
  console.log("Verification result:", result);
}
main().catch(console.error);
