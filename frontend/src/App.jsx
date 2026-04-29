import { useState } from 'react';
import { useVotingContract } from './hooks/useVotingContract';
import { useVotingData } from './hooks/useVotingData';
import { useVotingActions } from './hooks/useVotingActions';
import Header from './components/Header';
import WalletConnect from './components/WalletConnect';
import Countdown from './components/Countdown';
import CandidateList from './components/CandidateList';
import Results from './components/Results';
import AdminPanel from './components/AdminPanel';
import { Alert } from './components/ui/Alert';
import { Badge } from './components/ui/Badge';

// Bento Grid Item Component
const BentoItem = ({ children, className = '', colSpan = 1, rowSpan = 1, glow = false }) => (
  <div 
    className={`
      relative rounded-3xl overflow-hidden
      bg-gradient-to-br from-white/[0.05] to-white/[0.02]
      backdrop-blur-xl
      border border-white/[0.08]
      ${glow ? 'shadow-[0_0_40px_-10px_rgba(0,243,255,0.3)]' : ''}
      ${colSpan === 2 ? 'md:col-span-2' : ''}
      ${rowSpan === 2 ? 'md:row-span-2' : ''}
      ${className}
    `}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/[0.03] via-transparent to-neon-purple/[0.03]" />
    <div className="relative z-10 h-full">
      {children}
    </div>
  </div>
);

// Status Badge Component
const StatusBadge = ({ isVotingActive, votingStartTime }) => {
  if (isVotingActive) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-neon-green/10 border border-neon-green/30">
        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
        <span className="text-neon-green text-sm font-medium">Voting Active</span>
      </div>
    );
  }
  if (votingStartTime > 0) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-neon-pink/10 border border-neon-pink/30">
        <span className="w-2 h-2 rounded-full bg-neon-pink" />
        <span className="text-neon-pink text-sm font-medium">Voting Ended</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-neon-gold/10 border border-neon-gold/30">
      <span className="w-2 h-2 rounded-full bg-neon-gold" />
      <span className="text-neon-gold text-sm font-medium">Not Started</span>
    </div>
  );
};

function App() {
  const [alert, setAlert] = useState(null);

  const {
    contract,
    account,
    isOwner,
    isConnecting,
    connectWallet,
    disconnectWallet,
  } = useVotingContract();

  const {
    candidates,
    hasVoted,
    isVotingActive,
    timeRemaining,
    votingStartTime,
    winner,
    loading,
    refresh,
  } = useVotingData(contract, account);

  const {
    vote,
    addCandidate,
    startVoting,
    endVoting,
    isVoting,
    isAddingCandidate,
    isTogglingVoting,
  } = useVotingActions(contract, refresh);

  const showAlert = (message, type) => {
    setAlert({ message, type });
  };

  const handleVote = async (candidateId) => {
    const result = await vote(candidateId);
    if (result.success) {
      showAlert('Vote cast successfully!', 'success');
    } else {
      showAlert(result.error, 'error');
    }
  };

  const handleAddCandidate = async (name) => {
    const result = await addCandidate(name);
    if (result.success) {
      showAlert('Candidate added successfully!', 'success');
    }
    return result;
  };

  const totalVotes = candidates.reduce((sum, c) => sum + Number(c.voteCount || 0), 0);

  return (
    <div className="min-h-screen pb-12 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-dark-800 via-dark-900 to-black">
      <Header />

      {alert && (
        <div className="fixed top-4 right-4 z-50">
          <Alert
            message={alert.message}
            type={alert.type}
            onClose={() => setAlert(null)}
          />
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <WalletConnect 
            account={account}
            connectWallet={connectWallet}
            disconnectWallet={disconnectWallet}
            isConnecting={isConnecting}
          />
        </div>

        {account ? (
          /* Bento Grid Layout */
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-min">
            
            {/* Status Card - Large */}
            <BentoItem colSpan={2} rowSpan={1} glow={isVotingActive}>
              <div className="p-6 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/40 text-sm uppercase tracking-wider">Status</span>
                  <StatusBadge isVotingActive={isVotingActive} votingStartTime={votingStartTime} />
                </div>
                <Countdown 
                  timeRemaining={timeRemaining}
                  isVotingActive={isVotingActive}
                  votingStartTime={votingStartTime}
                />
              </div>
            </BentoItem>

            {/* Stats Card */}
            <BentoItem>
              <div className="p-6">
                <div className="text-white/40 text-sm mb-1">Total Votes</div>
                <div className="text-4xl font-display font-bold text-white">{totalVotes}</div>
                <div className="text-white/30 text-xs mt-2">Across {candidates.length} candidates</div>
              </div>
            </BentoItem>

            {/* Participants Card */}
            <BentoItem>
              <div className="p-6">
                <div className="text-white/40 text-sm mb-1">Voter Turnout</div>
                <div className="text-4xl font-display font-bold text-neon-blue">{Math.round((totalVotes / (candidates.length || 1)) * 10)}%</div>
                <div className="text-white/30 text-xs mt-2">Participation rate</div>
              </div>
            </BentoItem>

            {/* Admin Panel - Large */}
            {isOwner && (
              <BentoItem colSpan={2} className="border-neon-purple/30">
                <div className="p-6">
                  <AdminPanel 
                    addCandidate={handleAddCandidate}
                    startVoting={startVoting}
                    endVoting={endVoting}
                    isVotingActive={isVotingActive}
                    isAddingCandidate={isAddingCandidate}
                    isTogglingVoting={isTogglingVoting}
                    candidatesCount={candidates.length}
                  />
                </div>
              </BentoItem>
            )}

            {/* Candidates Grid - Large */}
            <BentoItem colSpan={isOwner ? 2 : 4} rowSpan={2}>
              <div className="p-6 h-full">
                <CandidateList 
                  candidates={candidates}
                  hasVoted={hasVoted}
                  isVotingActive={isVotingActive}
                  account={account}
                  vote={handleVote}
                  loading={loading || isVoting}
                />
              </div>
            </BentoItem>

            {/* Results - Full Width */}
            {!isVotingActive && candidates.length > 0 && (
              <BentoItem colSpan={4} className="border-neon-gold/30">
                <div className="p-6">
                  <Results winner={winner} candidates={candidates} />
                </div>
              </BentoItem>
            )}
          </div>
        ) : (
          /* Not Connected State */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <BentoItem colSpan={1} rowSpan={2} glow>
              <div className="p-8 flex flex-col justify-center h-full">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-display font-bold text-white mb-3">
                  Blockchain Voting
                </h2>
                <p className="text-white/50 leading-relaxed">
                  Secure, transparent, and immutable voting on Ethereum Sepolia. 
                  Every vote is recorded on the blockchain forever.
                </p>
              </div>
            </BentoItem>

            <BentoItem>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-neon-blue/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <span className="text-white font-medium">Tamper-Proof</span>
                </div>
                <p className="text-white/40 text-sm">Votes recorded immutably on blockchain</p>
              </div>
            </BentoItem>

            <BentoItem>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-neon-purple/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-neon-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <span className="text-white font-medium">Transparent</span>
                </div>
                <p className="text-white/40 text-sm">Anyone can verify the results</p>
              </div>
            </BentoItem>

            <BentoItem>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-neon-pink/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-neon-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-white font-medium">One Vote Only</span>
                </div>
                <p className="text-white/40 text-sm">Wallet-based voting ensures fairness</p>
              </div>
            </BentoItem>

            <BentoItem>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-neon-green/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-white font-medium">Real-Time</span>
                </div>
                <p className="text-white/40 text-sm">Live updates as votes come in</p>
              </div>
            </BentoItem>
          </div>
        )}
      </main>

      <footer className="mt-16 text-center">
        <p className="text-white/20 text-sm">
          Powered by Ethereum Sepolia • Built with React, Ethers.js & Hardhat
        </p>
      </footer>
    </div>
  );
}

export default App;
