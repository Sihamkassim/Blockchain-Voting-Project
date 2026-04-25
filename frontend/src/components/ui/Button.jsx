export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading = false,
  disabled = false,
  className = '',
  onClick,
  ...props 
}) => {
  const baseStyles = 'relative font-display font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden';
  
  const variants = {
    primary: 'bg-gradient-to-r from-neon-blue to-neon-purple text-dark-900 hover:shadow-[0_8px_30px_rgba(0,243,255,0.5)] hover:-translate-y-0.5',
    secondary: 'bg-white/5 text-white/80 border border-white/20 hover:bg-white/10 hover:border-white/40 hover:text-white hover:-translate-y-0.5 backdrop-blur-sm',
    danger: 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-[0_8px_30px_rgba(239,68,68,0.5)] hover:-translate-y-0.5',
    outline: 'bg-transparent border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10 hover:shadow-[0_0_20px_rgba(0,243,255,0.3)]',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  };
  
  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${disabled || isLoading ? 'opacity-60 cursor-not-allowed' : ''}`;
  
  return (
    <button 
      className={combinedClassName}
      disabled={disabled || isLoading}
      onClick={onClick}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
