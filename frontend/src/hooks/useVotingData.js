import { useState, useEffect, useCallback } from 'react';

export const useVotingData = (contract, account) => {
  const [candidates, setCandidates] = useState([]);
  const [hasVoted, setHasVoted] = useState(false);
  const [isVotingActive, setIsVotingActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [winner, setWinner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const refresh = useCallback(() => {
    setRefreshTrigger(prev => prev + 1);
  }, []);

  const fetchData = useCallback(async () => {
    if (!contract || !account) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      const [candidatesData, voted, active, remaining] = await Promise.all([
        contract.getCandidates(),
        contract.hasVoted(account),
        contract.isVotingActive(),
        contract.getTimeRemaining(),
      ]);

      setCandidates(candidatesData);
      setHasVoted(voted);
      setIsVotingActive(active);
      setTimeRemaining(Number(remaining));

      if (!active && candidatesData.length > 0) {
        try {
          const winnerData = await contract.getWinner();
          setWinner({
            name: winnerData.winnerName,
            voteCount: Number(winnerData.winnerVoteCount),
          });
        } catch (e) {
          setWinner(null);
        }
      } else {
        setWinner(null);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, [contract, account]);

  useEffect(() => {
    fetchData();
  }, [fetchData, refreshTrigger]);

  useEffect(() => {
    if (!isVotingActive) return;
    
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setIsVotingActive(false);
          refresh();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isVotingActive, refresh]);

  return {
    candidates,
    hasVoted,
    isVotingActive,
    timeRemaining,
    winner,
    loading,
    refresh,
  };
};
