import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const GlassCard = ({ 
  children, 
  className, 
  hoverable = false, 
  initial = { opacity: 0, y: 20 },
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  ...props 
}) => {
  const Component = hoverable ? motion.div : 'div';
  
  return (
    <Component
      initial={hoverable ? initial : undefined}
      animate={hoverable ? animate : undefined}
      whileHover={hoverable ? { y: -5, scale: 1.01, backgroundColor: 'rgba(31, 43, 73, 0.4)' } : undefined}
      transition={transition}
      className={cn(
        "glass-panel rounded-lg p-6 relative overflow-hidden transition-colors duration-400 ease-out-expo",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export default GlassCard;
