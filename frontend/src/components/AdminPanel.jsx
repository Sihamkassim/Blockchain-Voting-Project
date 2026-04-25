import { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';

function AdminPanel({ 
  addCandidate, 
  startVoting, 
  endVoting, 
  isVotingActive, 
  isAddingCandidate, 
  isTogglingVoting,
  candidatesCount 
}) {
  const [candidateName, setCandidateName] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    if (!candidateName.trim()) {
      setError('Candidate name is required');
      return;
    }
    
    const result = await addCandidate(candidateName.trim());
    if (result.success) {
      setCandidateName('');
    } else {
      setError(result.error);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 border-neon-purple/30" glow>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-neon-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-white">Admin Panel</h2>
          <p className="text-white/40 text-sm">Manage Election Candidates</p>
        </div>
        <Badge variant="gradient" size="sm" className="ml-auto">Owner Only</Badge>
      </div>
      
      {/* Voting Controls */}
      <div className="mb-6 p-4 rounded-xl bg-dark-700/50 border border-neon-purple/20">
        <div className="flex items-center justify-between mb-4">
          <span className="text-white/70">Voting Status</span>
          <Badge variant={isVotingActive ? "success" : "warning"}>
            {isVotingActive ? "🟢 Open" : "🔴 Closed"}
          </Badge>
        </div>
        
        {!isVotingActive ? (
          <Button 
            onClick={startVoting}
            isLoading={isTogglingVoting}
            disabled={candidatesCount === 0}
            className="w-full"
            size="lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Start Voting
          </Button>
        ) : (
          <Button 
            onClick={endVoting}
            isLoading={isTogglingVoting}
            variant="danger"
            className="w-full"
            size="lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
            </svg>
            Stop Voting
          </Button>
        )}
        
        {candidatesCount === 0 && !isVotingActive && (
          <p className="text-neon-pink text-sm mt-2 text-center">
            Add at least one candidate before starting
          </p>
        )}
      </div>

      {/* Add Candidates - Only when voting is NOT active */}
      {!isVotingActive ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Candidate Name"
            placeholder="Enter candidate name..."
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            error={error}
          />
          <Button 
            type="submit" 
            isLoading={isAddingCandidate}
            className="w-full"
            size="lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Candidate
          </Button>
        </form>
      ) : (
        <div className="text-center py-4">
          <p className="text-white/50">Voting is in progress</p>
          <p className="text-white/30 text-sm mt-1">Cannot add candidates while voting is open</p>
        </div>
      )}
    </Card>
  );
}

export default AdminPanel;
