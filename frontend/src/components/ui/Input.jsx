export const Input = ({ 
  label,
  error,
  className = '',
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-white/60 mb-2">
          {label}
        </label>
      )}
      <input
        {...props}
        className={`
          w-full px-4 py-3 rounded-xl
          bg-dark-700/50 border border-white/10
          text-white placeholder-white/30
          focus:outline-none focus:border-neon-blue/50 focus:ring-2 focus:ring-neon-blue/20
          transition-all duration-200
          relative z-10
          pointer-events-auto
          ${error ? 'border-neon-pink focus:border-neon-pink focus:ring-neon-pink/20' : ''}
          ${className}
        `}
      />
      {error && (
        <p className="mt-2 text-sm text-neon-pink flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
