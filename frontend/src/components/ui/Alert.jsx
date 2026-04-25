import { useEffect, useState } from 'react';

export const Alert = ({ 
  message, 
  type = 'info',
  duration = 5000,
  onClose,
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(100);
  
  useEffect(() => {
    if (!duration) return;
    
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
      
      if (remaining <= 0) {
        setIsVisible(false);
        onClose?.();
        clearInterval(interval);
      }
    }, 16);
    
    return () => clearInterval(interval);
  }, [duration, onClose]);
  
  if (!isVisible) return null;
  
  const variants = {
    success: 'bg-neon-green/10 border-neon-green/50 text-neon-green',
    error: 'bg-neon-pink/10 border-neon-pink/50 text-neon-pink',
    warning: 'bg-neon-gold/10 border-neon-gold/50 text-neon-gold',
    info: 'bg-neon-blue/10 border-neon-blue/50 text-neon-blue',
  };
  
  const icons = {
    success: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    warning: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };
  
  return (
    <div 
      className={`
        fixed top-4 right-4 z-50 
        flex items-start gap-3 p-4 rounded-xl border backdrop-blur-sm
        animate-in slide-in-from-top-2 fade-in duration-300
        ${variants[type]}
        ${className}
      `}
    >
      {icons[type]}
      <div className="flex-1">
        <p className="font-medium">{message}</p>
      </div>
      <button 
        onClick={() => { setIsVisible(false); onClose?.(); }}
        className="p-1 hover:bg-white/10 rounded-lg transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      {duration > 0 && (
        <div 
          className="absolute bottom-0 left-0 h-0.5 bg-current opacity-30"
          style={{ width: `${progress}%`, transition: 'width 16ms linear' }}
        />
      )}
    </div>
  );
};

export default Alert;
