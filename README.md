# 🗳️ Blockchain Voting dApp

A **secure, transparent, and immutable** voting system built on Ethereum Sepolia testnet with a stunning dark neon UI.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Solidity](https://img.shields.io/badge/solidity-0.8.19-black.svg)
![React](https://img.shields.io/badge/react-18-61DAFB.svg)

---

## 📋 Table of Contents

- [System Overview](#system-overview)
- [What This System Does](#what-this-system-does)
- [Architecture](#architecture)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
  - [Step 1: Smart Contract](#step-1-smart-contract)
  - [Step 2: Frontend](#step-2-frontend)
- [How to Use](#how-to-use)
  - [As an Admin (Contract Owner)](#as-an-admin-contract-owner)
  - [As a Voter](#as-a-voter)
- [Admin Guide](#admin-guide)
- [Security Model](#security-model)
- [Troubleshooting](#troubleshooting)
- [Project Structure](#project-structure)

---

## 🎯 System Overview

This is a **decentralized voting application (dApp)** that eliminates the need for trusted intermediaries. Every vote is recorded on the Ethereum blockchain, making it:

- **Immutable** — Once cast, votes cannot be altered or deleted
- **Transparent** — Anyone can verify vote counts and results
- **Censorship-resistant** — No central authority can stop the voting
- **Trustless** — Code enforces rules, not people

### Perfect Use Cases
- Community governance (DAOs)
- Organizational elections
- Transparent polls
- Decision-making processes
- Proof-of-concept for blockchain voting

---

## 🤔 What This System Does

### Core Functionality

| Feature | Description |
|---------|-------------|
| **Candidate Management** | Admin can add candidates before voting starts |
| **Secure Voting** | One person = One vote (enforced by smart contract) |
| **Real-time Results** | Watch vote counts update live as votes come in |
| **Time-bound Voting** | Voting automatically closes after set duration |
| **Winner Calculation** | Automatic winner announcement when voting ends |
| **Double-vote Prevention** | Contract rejects duplicate votes from same address |

### User Flow

```
┌─────────────────────────────────────────────────────────┐
│  ADMIN FLOW                                              │
│  1. Deploy contract with voting duration                │
│  2. Add candidate names                                  │
│  3. Share dApp link with voters                          │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│  VOTER FLOW                                              │
│  1. Connect MetaMask wallet                              │
│  2. View candidates & current standings                  │
│  3. Click "Vote" on preferred candidate                  │
│  4. Confirm transaction in MetaMask                       │
│  5. See vote recorded on blockchain                       │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│  RESULTS                                                │
│  • Live countdown shows time remaining                  │
│  • Vote percentages update in real-time                 │
│  • Winner displayed when voting ends                      │
└─────────────────────────────────────────────────────────┘
```

---

## 🏗️ Architecture

### System Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React 18)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │   Header     │  │  Countdown   │  │   Candidate List     │   │
│  │  (Orbitron)  │  │   (Timer)    │  │   (Vote Cards)       │   │
│  └──────────────┘  └──────────────┘  └──────────────────────┘   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ Wallet Conn. │  │ Admin Panel  │  │      Results         │   │
│  │  (MetaMask)  │  │ (Owner Only) │  │   (Winner Display)   │   │
│  └──────────────┘  └──────────────┘  └──────────────────────┘   │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              CUSTOM HOOKS (Ethers.js)                    │   │
│  │   useVotingContract  │  useVotingData  │  useVotingActions│   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ JSON-RPC (HTTPS)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     ETHEREUM SEPOLIA TESTNET                     │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              VOTING SMART CONTRACT (Solidity)            │   │
│  │                                                          │   │
│  │   • addCandidate()  - Owner only                         │   │
│  │   • vote()          - One per address                    │   │
│  │   • getWinner()     - Calculate winner                   │   │
│  │   • hasVoted        - Mapping: address → bool            │   │
│  │   • candidates[]    - Array of candidates                │   │
│  │   • endTime         - Voting deadline                    │   │
│  │                                                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                   │
│                              ▼                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              BLOCKCHAIN (Immutable Ledger)               │   │
│  │         Every vote = Permanent on-chain record           │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### Frontend Architecture (Component-Based)

```
src/
├── components/
│   ├── ui/                    # Reusable UI Components
│   │   ├── Button.jsx         # Gradient/neon buttons
│   │   ├── Card.jsx           # Glass-morphism cards
│   │   ├── Badge.jsx          # Status indicators
│   │   ├── Alert.jsx          # Toast notifications
│   │   └── Input.jsx          # Styled inputs
│   ├── Header.jsx             # Logo + features list
│   ├── WalletConnect.jsx      # MetaMask connection
│   ├── Countdown.jsx          # Voting timer
│   ├── CandidateList.jsx      # Voting cards
│   ├── Results.jsx            # Winner display
│   └── AdminPanel.jsx         # Candidate management
├── hooks/
│   ├── useVotingContract.js   # Wallet connection logic
│   ├── useVotingData.js       # Data fetching
│   └── useVotingActions.js    # Vote/actions logic
├── App.jsx                    # Main app composition
└── contractConfig.js          # ABI & contract address
```

---

## ✨ Features

### 🔒 Security Features
- **Double Voting Prevention** — Smart contract mapping ensures one vote per wallet address
- **Owner Authorization** — Only contract deployer can add candidates
- **Time Lock** — Voting period enforced by blockchain timestamp
- **Immutable Records** — All votes permanently stored on Ethereum
- **Event Emission** — Every action logged for transparency

### 🎨 UI/UX Features
- **Dark Neon Theme** — Cyberpunk aesthetic with glowing accents
- **Glass-morphism Cards** — Modern frosted glass effects
- **Animated Countdown** — Live timer with flip-clock style
- **Progress Bars** — Real-time vote percentage visualization
- **Toast Notifications** — Success/error feedback
- **Responsive Design** — Works on desktop & mobile
- **Hover Effects** — Interactive glow animations

### 🔧 Technical Features
- **Custom React Hooks** — Decoupled, reusable logic
- **Component-Based** — Modular, maintainable code
- **Real-time Updates** — Automatic UI refresh on blockchain events
- **MetaMask Integration** — Seamless wallet connection
- **Network Auto-switch** — Prompts to switch to Sepolia
- **Error Handling** — Graceful failure states

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Smart Contract** | Solidity 0.8.19 |
| **Development** | Hardhat 3.x |
| **Frontend** | React 18.3 |
| **Build Tool** | Vite 5.x |
| **Blockchain** | Ethers.js 6.x |
| **Styling** | Tailwind CSS 3.4 |
| **Network** | Ethereum Sepolia |
| **Wallet** | MetaMask |

### Design System
- **Primary Fonts**: Orbitron (display), Inter (body), JetBrains Mono (code)
- **Color Palette**: Dark grays (`#0a0a0f`) with neon accents (cyan, purple, pink, green, gold)
- **Animations**: Pulse glow, float, shimmer, gradient shift

---

## 📦 Prerequisites

Before you begin, ensure you have:

1. **Node.js** (v18 or higher)
2. **MetaMask** browser extension installed
3. **Sepolia Testnet ETH** (get from [faucet](https://sepoliafaucet.com))
4. **Git** (optional, for cloning)

---

## 🚀 Installation & Setup

### Step 1: Smart Contract

```bash
# Navigate to blockchain folder
cd blockchain

# Install dependencies
npm install --legacy-peer-deps

# Compile the contract
npx hardhat compile

# Set up environment variables
copy .env.example .env

# Edit .env file:
# PRIVATE_KEY=your_private_key_without_0x_prefix
# SEPOLIA_RPC_URL=https://rpc.sepolia.org

# Deploy to Sepolia testnet
npx hardhat run scripts/deploy.js --network sepolia
```

**What happens:**
- Contract deploys with 1-hour voting duration (configurable)
- Console outputs: `Contract Address: 0x...`
- **Copy this address** — you'll need it for the frontend

### Step 2: Frontend

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# IMPORTANT: Update contract address
# Edit src/contractConfig.js:
# export const CONTRACT_ADDRESS = "0xYourDeployedAddressHere";

# Start development server
npm run dev
```

**Access the dApp:**
- Open browser to `http://localhost:3000`
- Connect MetaMask when prompted
- Switch to Sepolia network if needed

---

## 🎮 How to Use

### As an Admin (Contract Owner)

**Who is the admin?**
- The wallet address that **deployed the contract**
- Only this address can access the Admin Panel

**Admin Steps:**

1. **Connect MetaMask** with the deployment wallet
2. **Look for the Admin Panel** — it appears automatically for the owner
3. **Add Candidates:**
   ```
   ┌─────────────────────────────────┐
   │  Admin Panel                   │
   │  ─────────────────────────────  │
   │  Candidate Name: [Alice    ]     │
   │                                 │
   │         [Add Candidate]         │
   │                                 │
   │  Current Candidates: 3           │
   └─────────────────────────────────┘
   ```
4. **Enter candidate name** in the input field
5. **Click "Add Candidate"**
6. **Confirm the transaction** in MetaMask
7. **Wait for confirmation** — green toast appears
8. **Repeat** for all candidates
9. **Share the dApp URL** with voters

**Important Admin Notes:**
- ✅ You can add candidates anytime before voting ends
- ✅ Voting duration was set during deployment (default: 1 hour)
- ❌ You **cannot** remove candidates once added
- ❌ You **cannot** change voting duration after deployment
- ❌ You **cannot** reset votes

### As a Voter

**Prerequisites:**
- MetaMask wallet with Sepolia ETH (for gas fees)

**Voting Steps:**

1. **Open the dApp** at the provided URL
2. **Click "Connect Wallet"** button
3. **Approve connection** in MetaMask
4. **Switch to Sepolia** if prompted (or manually switch in MetaMask)
5. **View the countdown** — voting must be active
6. **Browse candidates** — see names and current vote counts
7. **Click "Vote"** on your preferred candidate
8. **Confirm transaction** in MetaMask (~$0.01-0.10 in Sepolia ETH)
9. **Wait for confirmation** — button changes to "Voted ✓"
10. **Watch results** update in real-time

**Voter Restrictions:**
- ❌ Can only vote once per wallet
- ❌ Cannot vote after time expires
- ❌ Cannot change vote after casting

---

## 👑 Admin Guide

### Deploying a New Voting Round

```bash
# 1. If you want different voting duration, edit deploy.js:
const votingDuration = 7200; // 2 hours in seconds

# 2. Deploy new contract
npx hardhat run scripts/deploy.js --network sepolia

# 3. Copy new contract address

# 4. Update frontend/src/contractConfig.js with new address

# 5. Restart frontend: npm run dev
```

### Checking Contract Details

Visit [Sepolia Etherscan](https://sepolia.etherscan.io) and search your contract address to:
- View all transactions
- See emitted events (votes, candidate additions)
- Verify contract code
- Check current state

### Common Admin Tasks

| Task | How To |
|------|--------|
| Add more candidates | Use Admin Panel in dApp |
| See who voted | Check Etherscan events or add event listener |
| End voting early | Not possible — must wait for time expiry |
| Get test ETH | Visit [Sepolia Faucet](https://sepoliafaucet.com) |
| Verify deployment | Run `npx hardhat verify --network sepolia CONTRACT_ADDRESS` |

---

## 🔐 Security Model

### Smart Contract Security

```solidity
// Double voting prevention
mapping(address => bool) public hasVoted;

modifier votingActive() {
    require(block.timestamp < endTime, "Voting has ended");
    _;
}

modifier onlyOwner() {
    require(msg.sender == owner, "Only owner");
    _;
}

function vote(uint _candidateId) external votingActive {
    require(!hasVoted[msg.sender], "Already voted");
    // ... voting logic
}
```

### Attack Vectors & Mitigations

| Attack | Prevention |
|--------|------------|
| Double voting | `hasVoted` mapping checked |
| Unauthorized candidates | `onlyOwner` modifier |
| Voting after deadline | `votingActive` timestamp check |
| Reentrancy | No external calls in vote function |
| Integer overflow | Solidity 0.8.x built-in checks |

---

## 🔧 Troubleshooting

### "MetaMask Not Detected"
**Solution:** Install MetaMask extension and refresh page

### "Please switch to Sepolia network"
**Solution:** 
- Click "Switch Network" button when prompted
- Or manually: MetaMask → Networks → Sepolia Test Network

### "Transaction Failed" / "Insufficient funds"
**Solution:** Get Sepolia ETH from [faucet](https://sepoliafaucet.com)

### "Only owner can add candidates"
**Solution:** 
- Connect with the wallet that deployed the contract
- Check contract address is correct in `contractConfig.js`

### "Already voted"
**Solution:** Each wallet can only vote once. Use a different wallet or reset if testing locally.

### "Voting has ended"
**Solution:** Deploy a new contract with fresh duration

### Frontend not loading styles
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Contract deployment fails
**Solution:**
- Check PRIVATE_KEY format (no `0x` prefix)
- Verify you have Sepolia ETH in deployer wallet
- Check RPC URL is valid

---

## 📁 Project Structure

```
blockchain-voting-project/
│
├── 📁 blockchain/                    # Smart Contract Layer
│   ├── 📁 contracts/
│   │   └── Voting.sol               # Core voting logic
│   ├── 📁 scripts/
│   │   └── deploy.js                # Deployment script
│   ├── hardhat.config.js            # Network configuration
│   ├── .env.example                 # Environment template
│   └── package.json
│
├── 📁 frontend/                     # User Interface Layer
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 📁 ui/               # Reusable UI kit
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Alert.jsx
│   │   │   │   └── Input.jsx
│   │   │   ├── Header.jsx           # App header with features
│   │   │   ├── WalletConnect.jsx    # MetaMask integration
│   │   │   ├── Countdown.jsx        # Voting timer
│   │   │   ├── CandidateList.jsx    # Vote casting UI
│   │   │   ├── Results.jsx          # Winner display
│   │   │   └── AdminPanel.jsx       # Admin controls
│   │   ├── 📁 hooks/
│   │   │   ├── useVotingContract.js # Wallet connection
│   │   │   ├── useVotingData.js     # Data fetching
│   │   │   └── useVotingActions.js  # Voting actions
│   │   ├── App.jsx                  # Main app
│   │   ├── contractConfig.js        # Contract details
│   │   └── index.css                # Tailwind styles
│   ├── tailwind.config.cjs          # Tailwind configuration
│   ├── postcss.config.cjs           # PostCSS config
│   ├── index.html                   # HTML entry
│   └── package.json
│
└── README.md                          # This file
```

---

## 📜 License

MIT License — Free to use, modify, and distribute.

---

## 🆘 Support & Resources

- **Hardhat Docs**: https://hardhat.org/docs
- **Ethers.js Docs**: https://docs.ethers.io
- **MetaMask Docs**: https://docs.metamask.io
- **Sepolia Faucet**: https://sepoliafaucet.com
- **Sepolia Explorer**: https://sepolia.etherscan.io

---

## 🎉 Quick Reference Card

```
┌────────────────────────────────────────────────────────┐
│  COMMAND CHEAT SHEET                                   │
├────────────────────────────────────────────────────────┤
│  cd blockchain                                         │
│  npm install --legacy-peer-deps                      │
│  npx hardhat compile                                   │
│  npx hardhat run scripts/deploy.js --network sepolia  │
├────────────────────────────────────────────────────────┤
│  cd frontend                                           │
│  npm install                                           │
│  npm run dev                                           │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│  ADMIN CHECKLIST                                       │
├────────────────────────────────────────────────────────┤
│  □ Get Sepolia ETH                                     │
│  □ Set PRIVATE_KEY in .env                             │
│  □ Deploy contract                                     │
│  □ Copy contract address                               │
│  □ Update contractConfig.js                            │
│  □ Add candidates via Admin Panel                      │
│  □ Test voting flow                                    │
│  □ Share URL with voters                               │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│  NETWORK INFO                                          │
├────────────────────────────────────────────────────────┤
│  Name: Sepolia Testnet                                 │
│  Chain ID: 11155111 (0xaa36a7)                         │
│  RPC: https://rpc.sepolia.org                          │
│  Currency: SepoliaETH                                  │
└────────────────────────────────────────────────────────┘
```

---

**Built with 💙 for the Ethereum community**
#   B l o c k c h a i n - V o t i n g - P r o j e c t  
 