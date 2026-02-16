import { motion } from 'motion/react';

interface CTAButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'themed';
  theme?: string;
  className?: string;
  ariaLabel?: string;
}

export function CTAButton({ 
  children, 
  onClick, 
  href, 
  variant = 'primary',
  theme = '#3B82F6',
  className = '',
  ariaLabel
}: CTAButtonProps) {
  const baseClasses = "group relative px-8 py-4 text-lg font-bold text-white rounded-2xl overflow-hidden transition-all duration-300 shadow-lg";
  
  const gradientStyle = variant === 'primary' 
    ? 'bg-gradient-to-r from-[#3B82F6] to-[#F97316]'
    : '';

  const content = (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${gradientStyle} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel}
      style={variant === 'themed' ? { backgroundColor: theme } : {}}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 blur-xl" style={{
          background: variant === 'primary' 
            ? 'linear-gradient(to right, #3B82F6, #F97316)' 
            : theme
        }} />
      </div>
      
      {/* Ripple container */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 group-active:opacity-30 transition-opacity duration-300" />
      </div>
      
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return content;
}
