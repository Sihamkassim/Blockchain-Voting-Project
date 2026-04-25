# Blockchain Voting dApp - Project Guide

> **Capstone Project Documentation**  
> Decentralized voting system built on Ethereum Sepolia testnet with modern React frontend.

---

## System Overview

| Aspect | Description |
|--------|-------------|
| **Purpose** | Secure, transparent, tamper-proof voting for elections |
| **Blockchain** | Ethereum Sepolia Testnet |
| **Smart Contract** | Solidity 0.8.19 - Admin-controlled voting |
| **Frontend** | React 18 + Vite + Tailwind CSS |
| **Wallet** | MetaMask integration |

---

## Project Structure

```
blockchain-voting-project/
├── blockchain/                    # Smart Contract & Deployment
│   ├── contracts/
│   │   └── Voting.sol            # Core voting contract
│   ├── scripts/
│   │   └── deploy.js             # Deployment script
│   ├── hardhat.config.js         # Network configuration
│   └── .env                      # Private key & RPC URL
│
└── frontend/                      # React Application
    ├── src/
    │   ├── components/
    │   │   ├── AdminPanel.jsx    # Admin controls
    │   │   ├── CandidateList.jsx # Voting interface
    │   │   ├── Countdown.jsx     # Status display
    │   │   ├── Results.jsx       # Winner display
    │   │   ├── WalletConnect.jsx # MetaMask connection
    │   │   └── ui/               # Reusable UI components
    │   │       ├── Button.jsx
    │   │       ├── Card.jsx
    │   │       ├── Input.jsx
    │   │       ├── Badge.jsx
    │   │       └── Alert.jsx
    │   ├── hooks/
    │   │   ├── useVotingContract.js   # Contract connection
    │   │   ├── useVotingData.js       # Data fetching
    │   │   └── useVotingActions.js    # Vote/actions logic
    │   ├── contractConfig.js     # ABI & contract address
    │   ├── App.jsx               # Main application
    │   └── main.jsx              # Entry point
    └── package.json
```

---

## Smart Contract (Voting.sol)

### Data Structures

```solidity
struct Candidate {
    uint id;           // 1, 2, 3...
    string name;       // "Alice", "Bob"
    uint voteCount;    // Number of votes
}

// State Variables
address public owner;              // Deployer (admin)
uint public candidatesCount;      // Total candidates
bool public isVotingOpen;         // Admin controlled
uint public votingStartTime;      // Unix timestamp
uint public votingEndTime;        // Unix timestamp

// Mappings
mapping(uint => Candidate) public candidates;    // ID => Candidate
mapping(address => bool) public hasVoted;        // Voter => Voted?
```

### Functions

#### Admin Functions (Owner Only)

| Function | Purpose | Parameters |
|----------|---------|------------|
| `addCandidate(string _name)` | Add new candidate | `_name`: Candidate name |
| `startVoting()` | Begin voting period | None |
| `endVoting()` | Close voting & show results | None |

#### Voter Functions

| Function | Purpose | Parameters | Requirements |
|----------|---------|------------|--------------|
| `vote(uint _candidateId)` | Cast vote | `_candidateId`: 1-based index | Voting must be open, hasn't voted yet |

#### View Functions (Free to call)

| Function | Returns | Purpose |
|----------|---------|---------|
| `getCandidates()` | `Candidate[]` | List all candidates |
| `getWinner()` | `(string, uint)` | Winner name & vote count |
| `isVotingActive()` | `bool` | Is voting currently open? |
| `hasVoted(address)` | `bool` | Did this address vote? |

### Events

```solidity
event CandidateAdded(uint id, string name);           // New candidate
event Voted(address voter, uint candidateId);         // New vote
event VotingStarted(uint startTime);                  // Voting opened
event VotingEnded(uint endTime);                      // Voting closed
```

---

## Frontend Architecture

### Custom Hooks

#### `useVotingContract.js`
Connects to MetaMask and smart contract.

| Hook | Returns | Purpose |
|------|---------|---------|
| `useVotingContract()` | `{ contract, account, isOwner, connectWallet, disconnectWallet }` | Wallet connection & contract instance |

**Key Logic:**
- Detects MetaMask provider
- Requests account access
- Creates Ethers.js contract instance
- Checks if connected account is contract owner

#### `useVotingData.js`
Fetches blockchain data reactively.

| Hook | Returns | Purpose |
|------|---------|---------|
| `useVotingData(contract, account)` | `{ candidates, hasVoted, isVotingActive, winner, refresh }` | Live voting data |

**Auto-refresh:**
- Fetches on mount
- Auto-refresh every 5 seconds during voting
- Manual `refresh()` function available

#### `useVotingActions.js`
Handles transactions (write operations).

| Hook | Returns | Purpose |
|------|---------|---------|
| `useVotingActions(contract, refreshData)` | `{ vote, addCandidate, startVoting, endVoting, isVoting }` | Blockchain transactions |

**Transaction Flow:**
1. Set loading state
2. Send transaction
3. Wait for confirmation (`tx.wait()`)
4. Refresh data
5. Return success/error

### Key Components

#### `AdminPanel.jsx`
**Purpose:** Admin controls (add candidates, start/stop voting)  
**Props:**
- `addCandidate(name)` - Add candidate function
- `startVoting()` - Open voting
- `endVoting()` - Close voting
- `isVotingActive` - Current status
- `candidatesCount` - Number of candidates

**UI:**
- Status badge (🔴 Closed / 🟢 Open)
- Start/Stop voting buttons
- Add candidate form (only when voting closed)

#### `CandidateList.jsx`
**Purpose:** Display candidates and voting buttons  
**Props:**
- `candidates[]` - Array of candidates
- `hasVoted` - Has current user voted?
- `isVotingActive` - Can vote now?
- `vote(candidateId)` - Vote function

**Features:**
- Live vote counts
- Progress bars
- "Vote" button (disabled if already voted or voting closed)

#### `Countdown.jsx`
**Purpose:** Display voting status  
**Shows:**
- ⏳ Not Started → 🟢 Voting Active → 🔴 Voting Ended
- Elapsed time during voting
- Status badge with pulsing animation

#### `WalletConnect.jsx`
**Purpose:** MetaMask connection button  
**States:**
- Connect Wallet (not connected)
- Connected: `0x1234...5678` (with disconnect option)
- Connecting... (loading)

---

## Technology Stack

### Blockchain Layer
| Tool | Version | Purpose |
|------|---------|---------|
| Solidity | 0.8.19 | Smart contract language |
| Hardhat | 2.22.10 | Development environment |
| Ethers.js | 5.7.2 | Blockchain interaction |
| Sepolia | Testnet | Deployment network |

### Frontend Layer
| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.3 | UI framework |
| Vite | 5.3 | Build tool |
| Ethers.js | 6.x | Wallet connection |
| Tailwind CSS | 3.4.1 | Styling |
| PostCSS | 8.4.39 | CSS processing |

### External Services
| Service | Purpose |
|---------|---------|
| Alchemy | Sepolia RPC endpoint |
| MetaMask | Wallet provider |

---

## Key Features

### Security
- ✅ **One vote per wallet** - Enforced by smart contract
- ✅ **Admin-only controls** - Only owner can start/stop voting
- ✅ **Immutable records** - All votes on blockchain forever
- ✅ **No candidate removal** - Prevents tampering after setup

### UX Features
- ✅ **Real-time updates** - Auto-refresh every 5 seconds
- ✅ **Transaction feedback** - Loading states & success/error alerts
- ✅ **Bento grid layout** - Modern, Apple-style design
- ✅ **Glass-morphism UI** - Glass effect with neon accents
- ✅ **Responsive design** - Works on desktop & mobile

---

## Deployment Workflow

```
1. Deploy Contract
   npx hardhat run scripts/deploy.js --network sepolia
   
2. Copy contract address → contractConfig.js
   
3. Add Candidates (Admin)
   - Connect with deployer wallet
   - Add candidates (only when voting closed)
   
4. Start Voting
   - Click "Start Voting" during presentation
   
5. End Voting
   - Click "Stop Voting" to show results
```

---

## Environment Variables

### `blockchain/.env`
```
PRIVATE_KEY=0x...                    # Deployer wallet private key
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
```

### `frontend/src/contractConfig.js`
```javascript
export const CONTRACT_ADDRESS = "0x999Cd2CD1bF4133E86C6605491D5fEf8F572DDe9";
export const CONTRACT_ABI = [...];  // ABI array
```

---

## Gas Costs (Sepolia Testnet)

| Operation | Approx. Cost |
|-----------|--------------|
| Deploy contract | ~0.001 ETH |
| Add candidate | ~0.0001 ETH |
| Start voting | ~0.00005 ETH |
| Vote | ~0.0001 ETH |
| End voting | ~0.00005 ETH |

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Admin Panel  │  │ Candidates   │  │  Results     │  │
│  │ (Start/Stop) │  │ (Vote UI)    │  │  (Winner)    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                          │
│  ┌─────────────────────────────────────────────────────┐  │
│  │        Custom Hooks (Ethers.js)                    │  │
│  │  useVotingContract → useVotingData → useVotingActions│  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           │ JSON-RPC (Alchemy)
                           ▼
┌─────────────────────────────────────────────────────────┐
│              ETHEREUM SEPOLIA TESTNET                     │
│  ┌─────────────────────────────────────────────────────┐  │
│  │              VOTING CONTRACT (Solidity)            │  │
│  │                                                    │  │
│  │   • addCandidate()  ← Owner only                 │  │
│  │   • startVoting()   ← Owner only                 │  │
│  │   • endVoting()     ← Owner only                 │  │
│  │   • vote()          ← One per address            │  │
│  │   • getWinner()     ← View function              │  │
│  │                                                    │  │
│  │   State: candidates[], hasVoted[], isVotingOpen  │  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## Quick Reference

### Smart Contract Address
`0x999Cd2CD1bF4133E86C6605491D5fEf8F572DDe9` (Sepolia)

### Network Details
- **Chain ID:** 11155111 (0xaa36a7)
- **RPC:** https://eth-sepolia.g.alchemy.com/v2/...
- **Explorer:** https://sepolia.etherscan.io

### Admin Wallet
The wallet that deployed the contract is the **only** admin.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Contract not found" | Wrong network - switch to Sepolia in MetaMask |
| "Not owner" | Use the wallet that deployed the contract |
| "Voting not open" | Admin must click "Start Voting" first |
| "Already voted" | Each wallet can only vote once |
| High gas fees | Use Sepolia testnet (free test ETH from faucet) |

---

**Project Status:** ✅ Completed & Deployed  
**Last Updated:** April 2026
