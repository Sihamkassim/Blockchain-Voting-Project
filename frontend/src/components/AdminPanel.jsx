import { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';

function AdminPanel({ addCandidate, isVotingActive, isAddingCandidate }) {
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
      
      {isVotingActive ? (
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
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto rounded-full bg-neon-pink/10 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-neon-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-white/50">Voting has ended</p>
          <p className="text-white/30 text-sm mt-1">No more candidates can be added</p>
        </div>
      )}
    </Card>
  );
}

export default AdminPanel;
