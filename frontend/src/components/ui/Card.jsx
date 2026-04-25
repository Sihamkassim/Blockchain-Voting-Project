export const Card = ({ 
  children, 
  className = '',
  glow = false,
  hover = true,
  ...props 
}) => {
  return (
    <div 
      className={`
        glass-panel p-6
        ${hover ? 'card-hover' : ''}
        ${className}
      `}
      {...props}
    >
      {glow && <div className="glow-bg" />}
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`font-display text-xl font-bold text-white ${className}`}>
    {children}
  </h3>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
);

export default Card;
