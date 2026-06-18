import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface TerminalButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const TerminalButton = ({ children, onClick, className = '' }: TerminalButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02, x: 2, y: -2 }}
      whileTap={{ scale: 0.98, x: 0, y: 0 }}
      onClick={onClick}
      className={`
        px-6 py-3 
        bg-transparent 
        border-2 border-monokai-red 
        text-monokai-red 
        font-mono font-bold 
        uppercase tracking-widest
        relative
        overflow-hidden
        group
        transition-colors
        duration-300
        hover:bg-monokai-red
        hover:text-monokai-bg
        shadow-[4px_4px_0px_0px_rgba(255,97,136,0.3)]
        hover:shadow-none
        cursor-pointer
        ${className}
      `}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      
      {/* Glitch effect lines (optional, but cool for terminal vibe) */}
      <motion.div 
        className="absolute inset-0 bg-monokai-red opacity-0 group-hover:opacity-10 transition-opacity"
        initial={false}
      />
    </motion.button>
  );
};

export default TerminalButton;
