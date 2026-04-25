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
import { Card } from './components/ui/Card';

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
    winner,
    loading,
    refresh,
  } = useVotingData(contract, account);

  const {
    vote,
    addCandidate,
    isVoting,
    isAddingCandidate,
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

  return (
    <div className="min-h-screen pb-12">
      <Header />

      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}

      <main className="max-w-7xl mx-auto px-4 space-y-8">
        <WalletConnect 
          account={account}
          connectWallet={connectWallet}
          disconnectWallet={disconnectWallet}
          isConnecting={isConnecting}
        />

        {account && (
          <>
            <Countdown 
              timeRemaining={timeRemaining}
              isVotingActive={isVotingActive}
            />

            {isOwner && (
              <AdminPanel 
                addCandidate={handleAddCandidate}
                isVotingActive={isVotingActive}
                isAddingCandidate={isAddingCandidate}
              />
            )}

            <CandidateList 
              candidates={candidates}
              hasVoted={hasVoted}
              isVotingActive={isVotingActive}
              account={account}
              vote={handleVote}
              loading={loading || isVoting}
            />

            {!isVotingActive && winner && (
              <Results winner={winner} candidates={candidates} />
            )}
          </>
        )}

        {!account && (
          <Card className="max-w-2xl mx-auto text-center py-16">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 flex items-center justify-center mb-6 animate-float">
              <svg className="w-10 h-10 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              Ready to Vote?
            </h2>
            <p className="text-white/50 max-w-md mx-auto">
              Connect your MetaMask wallet to participate in secure, transparent blockchain voting on Sepolia testnet.
            </p>
          </Card>
        )}
      </main>

      <footer className="mt-16 text-center text-white/30 text-sm">
        <p>Powered by Ethereum Sepolia • Built with React & Ethers.js</p>
      </footer>
    </div>
  );
}

export default App;
