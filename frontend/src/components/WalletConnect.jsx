import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';

function WalletConnect({ account, connectWallet, disconnectWallet, isConnecting }) {
  const formatAddress = (addr) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  return (
    <Card className="max-w-lg mx-auto text-center p-8" glow>
      {!account ? (
        <div className="space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="font-display text-2xl font-bold text-white mb-2">Connect Wallet</h2>
          <p className="text-white/50 mb-6">Connect your MetaMask to participate in secure blockchain voting</p>
          <Button 
            onClick={connectWallet} 
            isLoading={isConnecting}
            size="lg"
            className="w-full"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Connect MetaMask
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
            <Badge variant="success" size="sm">Connected</Badge>
          </div>
          <div className="font-mono text-lg text-neon-blue bg-neon-blue/10 px-4 py-2 rounded-lg inline-block">
            {formatAddress(account)}
          </div>
          <Button 
            variant="secondary" 
            onClick={disconnectWallet}
            size="md"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Disconnect
          </Button>
        </div>
      )}
    </Card>
  );
}

export default WalletConnect;
