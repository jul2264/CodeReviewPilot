import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const GlassButton = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  icon: Icon, 
  isLoading = false,
  ...props 
}) => {
  const variants = {
    primary: "bg-gradient-to-r from-primary to-secondary text-surface font-bold shadow-[0px_20px_40px_rgba(193,128,255,0.15)] hover:scale-105",
    secondary: "bg-white/5 backdrop-blur-xl border border-white/10 text-white hover:bg-white/10",
    outline: "bg-transparent border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary",
    ghost: "bg-transparent text-on-surface-variant hover:text-white"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn(
        "rounded-xl flex items-center justify-center gap-2 transition-all duration-300 ease-out-expo disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : Icon ? (
        <Icon size={size === 'sm' ? 14 : 18} strokeWidth={2.5} />
      ) : null}
      {children}
    </motion.button>
  );
};

export default GlassButton;
