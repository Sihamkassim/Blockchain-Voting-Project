import { useState, useCallback } from 'react';

export const useVotingActions = (contract, refresh) => {
  const [isVoting, setIsVoting] = useState(false);
  const [isAddingCandidate, setIsAddingCandidate] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  const vote = useCallback(async (candidateId) => {
    if (!contract) return { success: false, error: 'Contract not connected' };

    setIsVoting(true);
    try {
      const tx = await contract.vote(candidateId);
      await tx.wait();
      
      setLastAction({ type: 'vote', candidateId, timestamp: Date.now() });
      refresh();
      
      return { success: true };
    } catch (error) {
      console.error('Voting error:', error);
      return { 
        success: false, 
        error: error.reason || error.message || 'Failed to cast vote' 
      };
    } finally {
      setIsVoting(false);
    }
  }, [contract, refresh]);

  const addCandidate = useCallback(async (name) => {
    if (!contract) return { success: false, error: 'Contract not connected' };

    setIsAddingCandidate(true);
    try {
      const tx = await contract.addCandidate(name);
      await tx.wait();
      
      setLastAction({ type: 'addCandidate', name, timestamp: Date.now() });
      refresh();
      
      return { success: true };
    } catch (error) {
      console.error('Error adding candidate:', error);
      return { 
        success: false, 
        error: error.reason || error.message || 'Failed to add candidate' 
      };
    } finally {
      setIsAddingCandidate(false);
    }
  }, [contract, refresh]);

  return {
    vote,
    addCandidate,
    isVoting,
    isAddingCandidate,
    lastAction,
  };
};
