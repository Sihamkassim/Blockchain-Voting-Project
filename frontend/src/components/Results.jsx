import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';

function Results({ winner, candidates }) {
  const totalVotes = candidates.reduce((sum, c) => sum + Number(c.voteCount), 0);
  
  // No winner or no votes yet
  if (!winner || totalVotes === 0) {
    return (
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="font-display text-3xl font-bold text-center mb-8">
          <span className="gradient-text">Election Results</span>
        </h2>
        <Card className="max-w-2xl mx-auto p-8 text-center">
          <p className="text-white/50">No votes have been cast yet.</p>
        </Card>
      </section>
    );
  }
  
  const winnerPercentage = totalVotes > 0 ? ((winner.voteCount / totalVotes) * 100).toFixed(1) : 0;
  
  return (
    <section className="max-w-6xl mx-auto px-4">
      <h2 className="font-display text-3xl font-bold text-center mb-8">
        <span className="gradient-text">Election Results</span>
      </h2>
      
      <Card className="max-w-2xl mx-auto mb-8 p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-gold/10 via-neon-purple/10 to-neon-blue/10" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-gold/5 rounded-full blur-3xl -mr-32 -mt-32" />
        
        <div className="relative text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <svg className="w-6 h-6 text-neon-gold" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <Badge variant="warning" size="lg">Winner</Badge>
          </div>
          
          <h3 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            {winner.name}
          </h3>
          
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-neon-gold">{winner.voteCount}</div>
              <div className="text-white/50 text-sm">Votes</div>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-neon-purple">{winnerPercentage}%</div>
              <div className="text-white/50 text-sm">Share</div>
            </div>
          </div>
        </div>
      </Card>

      <h3 className="font-display text-xl font-bold text-white/60 mb-4 text-center">
        Final Standings
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...candidates]
          .sort((a, b) => Number(b.voteCount) - Number(a.voteCount))
          .map((candidate, index) => {
            const percentage = totalVotes > 0 ? (Number(candidate.voteCount) / totalVotes * 100).toFixed(1) : 0;
            const isWinner = index === 0;
            
            return (
              <Card 
                key={candidate.id} 
                className={`p-4 ${isWinner ? 'border-neon-gold/50 bg-neon-gold/5' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold ${
                    isWinner 
                      ? 'bg-gradient-to-br from-neon-gold to-orange-500 text-dark-900' 
                      : 'bg-dark-600 text-white/60'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-bold text-white truncate">{candidate.name}</h4>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            isWinner 
                              ? 'bg-gradient-to-r from-neon-gold to-orange-500' 
                              : 'bg-white/30'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="font-mono text-sm text-white/60">{percentage}%</span>
                    </div>
                  </div>
                  <div className="font-mono font-bold text-white">{candidate.voteCount.toString()}</div>
                </div>
              </Card>
            );
          })}
      </div>
    </section>
  );
}

export default Results;
