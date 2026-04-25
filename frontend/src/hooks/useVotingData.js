import { useState, useEffect, useCallback } from 'react';

export const useVotingData = (contract, account) => {
  const [candidates, setCandidates] = useState([]);
  const [hasVoted, setHasVoted] = useState(false);
  const [isVotingActive, setIsVotingActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [votingStartTime, setVotingStartTime] = useState(0);
  const [votingEndTime, setVotingEndTime] = useState(0);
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
      
      const [candidatesData, voted, active, startTime, endTime] = await Promise.all([
        contract.getCandidates(),
        contract.hasVoted(account),
        contract.isVotingOpen(),
        contract.votingStartTime(),
        contract.votingEndTime(),
      ]);

      setCandidates(candidatesData);
      setHasVoted(voted);
      setIsVotingActive(active);
      setVotingStartTime(Number(startTime) * 1000); // Convert to ms
      setVotingEndTime(Number(endTime) * 1000); // Convert to ms
      
      // Calculate elapsed time for display
      if (Number(startTime) > 0) {
        const elapsed = Math.floor((Date.now() - Number(startTime) * 1000) / 1000);
        setTimeRemaining(elapsed > 0 ? elapsed : 0);
      } else {
        setTimeRemaining(0);
      }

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
    votingStartTime,
    votingEndTime,
    winner,
    loading,
    refresh,
  };
};
