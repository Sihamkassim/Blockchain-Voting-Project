import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';

function CandidateList({ candidates, hasVoted, isVotingActive, account, vote, loading }) {
  const totalVotes = candidates.reduce((sum, c) => sum + Number(c.voteCount), 0);

  if (loading && candidates.length === 0) {
    return (
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="font-display text-3xl font-bold text-center mb-8">
          <span className="gradient-text">Candidates</span>
        </h2>
        <div className="flex items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-neon-blue/20 border-t-neon-blue rounded-full animate-spin" />
        </div>
      </section>
    );
  }

  if (candidates.length === 0) {
    return (
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="font-display text-3xl font-bold text-center mb-8">
          <span className="gradient-text">Candidates</span>
        </h2>
        <Card className="text-center py-16">
          <div className="w-20 h-20 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <p className="text-white/50 text-lg">No candidates added yet</p>
          <p className="text-white/30 text-sm mt-2">Admin will add candidates soon</p>
        </Card>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-3xl font-bold">
          <span className="gradient-text">Candidates</span>
        </h2>
        <Badge variant="info" size="md">
          {totalVotes} Total Votes
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {candidates.map((candidate, index) => {
          const percentage = totalVotes > 0 ? (Number(candidate.voteCount) / totalVotes * 100).toFixed(1) : 0;
          
          return (
            <Card key={candidate.id} glow hover className="relative overflow-hidden">
              {index === 0 && Number(candidate.voteCount) > 0 && (
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-neon-gold/20 to-transparent -mr-10 -mt-10 rotate-45" />
              )}
              
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center font-display font-bold text-neon-blue">
                    #{candidate.id}
                  </div>
                  {index === 0 && Number(candidate.voteCount) > 0 && (
                    <Badge variant="warning" size="sm">Leading</Badge>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <h3 className="font-display text-2xl font-bold text-white">{candidate.name}</h3>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/50">Votes</span>
                    <span className="font-mono text-neon-blue font-bold">{candidate.voteCount.toString()}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="text-right text-xs text-white/30">{percentage}%</div>
                </div>
                
                {hasVoted ? (
                  <div className="flex items-center justify-center gap-2 py-3 rounded-xl bg-neon-green/10 border border-neon-green/30">
                    <svg className="w-5 h-5 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-neon-green font-medium">Vote Cast</span>
                  </div>
                ) : (
                  <Button
                    onClick={() => vote(candidate.id)}
                    disabled={!isVotingActive || !account || loading}
                    isLoading={loading}
                    variant={!isVotingActive ? 'secondary' : 'primary'}
                    className="w-full"
                  >
                    {!isVotingActive 
                      ? 'Voting Ended' 
                      : !account 
                        ? 'Connect Wallet' 
                        : 'Cast Vote'}
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export default CandidateList;
