import { useState, useCallback } from 'react';

export function useVotingActions(contract, refreshData) {
  const [isVoting, setIsVoting] = useState(false);
  const [isAddingCandidate, setIsAddingCandidate] = useState(false);
  const [isTogglingVoting, setIsTogglingVoting] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  const vote = useCallback(async (candidateId) => {
    if (!contract) {
      return { success: false, error: 'Contract not connected' };
    }

    try {
      setIsVoting(true);
      const tx = await contract.vote(candidateId);
      await tx.wait();
      setLastAction({ type: 'vote', candidateId, timestamp: Date.now() });
      refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.reason || error.message || 'Failed to vote' };
    } finally {
      setIsVoting(false);
    }
  }, [contract, refreshData]);

  const addCandidate = useCallback(async (name) => {
    if (!contract) {
      return { success: false, error: 'Contract not connected' };
    }

    try {
      setIsAddingCandidate(true);
      const tx = await contract.addCandidate(name);
      await tx.wait();
      setLastAction({ type: 'addCandidate', name, timestamp: Date.now() });
      refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.reason || error.message || 'Failed to add candidate' };
    } finally {
      setIsAddingCandidate(false);
    }
  }, [contract, refreshData]);

  // Admin: Start voting
  const startVoting = useCallback(async () => {
    if (!contract) {
      return { success: false, error: 'Contract not connected' };
    }

    try {
      setIsTogglingVoting(true);
      const tx = await contract.startVoting();
      await tx.wait();
      setLastAction({ type: 'startVoting', timestamp: Date.now() });
      refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.reason || error.message || 'Failed to start voting' };
    } finally {
      setIsTogglingVoting(false);
    }
  }, [contract, refreshData]);

  // Admin: End voting
  const endVoting = useCallback(async () => {
    if (!contract) {
      return { success: false, error: 'Contract not connected' };
    }

    try {
      setIsTogglingVoting(true);
      const tx = await contract.endVoting();
      await tx.wait();
      setLastAction({ type: 'endVoting', timestamp: Date.now() });
      refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.reason || error.message || 'Failed to end voting' };
    } finally {
      setIsTogglingVoting(false);
    }
  }, [contract, refreshData]);

  return {
    vote,
    addCandidate,
    startVoting,
    endVoting,
    isVoting,
    isAddingCandidate,
    isTogglingVoting,
    lastAction,
  };
}
