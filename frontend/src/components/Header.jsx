import { Badge } from './ui/Badge';

export const Header = () => (
  <header className="text-center py-12 px-4">
    <div className="inline-flex items-center gap-3 mb-4">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center animate-pulse-glow">
        <svg className="w-6 h-6 text-dark-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <Badge variant="gradient" size="md">Blockchain Powered</Badge>
    </div>
    
    <h1 className="font-display text-5xl md:text-7xl font-black mb-4 tracking-tight">
      <span className="gradient-text">VOTE</span>
      <span className="text-white/90">CHAIN</span>
    </h1>
    
    <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto font-light">
      Secure, transparent, and immutable voting on{' '}
      <span className="text-neon-blue font-medium">Ethereum Sepolia</span>
    </p>
    
    <div className="flex items-center justify-center gap-4 mt-8">
      <div className="flex items-center gap-2 text-white/40 text-sm">
        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
        <span>Immutable Records</span>
      </div>
      <div className="w-1 h-1 rounded-full bg-white/20" />
      <div className="flex items-center gap-2 text-white/40 text-sm">
        <span className="w-2 h-2 rounded-full bg-neon-purple animate-pulse" />
        <span>Double-Vote Proof</span>
      </div>
      <div className="w-1 h-1 rounded-full bg-white/20" />
      <div className="flex items-center gap-2 text-white/40 text-sm">
        <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
        <span>Real-Time Results</span>
      </div>
    </div>
  </header>
);

export default Header;
