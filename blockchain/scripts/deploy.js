// For Hardhat 2.x with ESM, we need to use dynamic import
async function main() {
  const votingDuration = 3600;

  console.log("Deploying Voting contract...");
  console.log(`Voting duration: ${votingDuration} seconds (1 hour)`);

  // Dynamic import to get hardhat runtime
  const hardhat = await import("hardhat");
  const { ethers } = hardhat;

  const Voting = await ethers.getContractFactory("Voting");
  const voting = await Voting.deploy(votingDuration);

  await voting.waitForDeployment();

  const address = await voting.getAddress();

  console.log(`\nContract deployed to: ${address}`);
  console.log(`Voting End Time: ${new Date(Date.now() + votingDuration * 1000).toISOString()}`);

  // Save deployment info
  const fs = await import("fs");
  fs.writeFileSync(
    "deployment-info.json",
    JSON.stringify({ address, votingDuration, deployedAt: new Date().toISOString() }, null, 2)
  );
  console.log("Deployment info saved to deployment-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });