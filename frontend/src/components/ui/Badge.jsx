export const Badge = ({ 
  children, 
  variant = 'default',
  size = 'md',
  className = '',
  pulse = false,
}) => {
  const variants = {
    default: 'bg-white/10 text-white/80 border border-white/20',
    success: 'bg-neon-green/20 text-neon-green border border-neon-green/50',
    warning: 'bg-neon-gold/20 text-neon-gold border border-neon-gold/50',
    danger: 'bg-neon-pink/20 text-neon-pink border border-neon-pink/50',
    info: 'bg-neon-blue/20 text-neon-blue border border-neon-blue/50',
    gradient: 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 text-white border border-neon-blue/30',
  };
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  };
  
  return (
    <span 
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full
        ${variants[variant]}
        ${sizes[size]}
        ${pulse ? 'animate-pulse' : ''}
        ${className}
      `}
    >
      {variant === 'success' && !pulse && (
        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
      )}
      {children}
    </span>
  );
};

export default Badge;
