import { Card } from './ui/Card';
import { Badge } from './ui/Badge';

function Countdown({ timeRemaining, isVotingActive, votingStartTime }) {
  const formatTime = (seconds) => {
    if (seconds <= 0) return ['00', '00', '00'];
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [
      hours.toString().padStart(2, '0'),
      minutes.toString().padStart(2, '0'),
      secs.toString().padStart(2, '0')
    ];
  };

  const [hours, minutes, seconds] = formatTime(timeRemaining);
  
  // Determine status message
  const getStatus = () => {
    if (isVotingActive) return { title: 'Voting In Progress', subtitle: 'Time Elapsed' };
    if (votingStartTime > 0) return { title: 'Voting Status', subtitle: 'Voting Has Ended' };
    return { title: 'Voting Status', subtitle: 'Voting Not Started' };
  };
  
  const status = getStatus();

  return (
    <Card className="max-w-2xl mx-auto" glow>
      <div className="text-center py-8">
        <h2 className="font-display text-sm uppercase tracking-[0.3em] text-white/40 mb-2">
          {status.title}
        </h2>
        
        {isVotingActive ? (
          <>
            <div className="flex items-center justify-center gap-4 md:gap-6">
              <TimeUnit value={hours} label="Hours" />
              <span className="text-4xl md:text-6xl text-neon-blue font-display animate-pulse">:</span>
              <TimeUnit value={minutes} label="Minutes" />
              <span className="text-4xl md:text-6xl text-neon-purple font-display animate-pulse">:</span>
              <TimeUnit value={seconds} label="Seconds" />
            </div>
            <p className="text-white/30 text-sm mt-4">Elapsed time since voting started</p>
          </>
        ) : (
          <div className={`font-display text-3xl md:text-5xl font-bold ${votingStartTime > 0 ? 'text-neon-pink' : 'text-neon-gold'}`}>
            {status.subtitle}
          </div>
        )}
        
        <div className="mt-8">
          <Badge 
            variant={isVotingActive ? 'success' : votingStartTime > 0 ? 'danger' : 'warning'} 
            size="lg"
            pulse={isVotingActive}
          >
            {isVotingActive ? '🟢 Voting Active' : votingStartTime > 0 ? '🔴 Voting Ended' : '⏳ Not Started'}
          </Badge>
        </div>
      </div>
    </Card>
  );
}

function TimeUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-20 h-24 md:w-28 md:h-32 rounded-2xl bg-dark-700/50 border border-white/10 flex items-center justify-center">
        <span className="font-display text-4xl md:text-6xl font-bold text-white tabular-nums">
          {value}
        </span>
      </div>
      <span className="mt-2 text-xs md:text-sm text-white/40 uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default Countdown;
