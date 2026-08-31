import React from 'react';
import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  variant = 'default',
  hover = true,
  ...props
}) {
  const variants = {
    default: 'card',
    glass: 'glass',
    lg: 'card-lg',
    minimal: 'bg-dark-900/50 border border-dark-800/50 rounded-xl p-4'
  };

  return (
    <motion.div
      className={`${variants[variant]} ${hover ? 'hover:scale-105' : ''} ${className}`}
      whileHover={hover ? { y: -4 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
