// Hardhat 2.x CommonJS syntax
const hre = require("hardhat");
const fs = require("fs");

async function main() {
  console.log("Deploying Voting contract (admin-controlled)...");
  console.log("Note: Admin must manually start/stop voting");

  const Voting = await hre.ethers.getContractFactory("Voting");
  const voting = await Voting.deploy();

  await voting.deployed();

  const address = voting.address;

  console.log(`\n✅ Contract deployed to: ${address}`);
  console.log("Next steps:");
  console.log("1. Add candidates (admin only)");
  console.log("2. Call startVoting() when ready to begin");
  console.log("3. Call endVoting() when presentation is done");

  // Save deployment info
  fs.writeFileSync(
    "deployment-info.json",
    JSON.stringify({ address, deployedAt: new Date().toISOString(), adminControlled: true }, null, 2)
  );
  console.log("Deployment info saved to deployment-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });