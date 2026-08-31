import React from 'react';
import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  isLoading = false,
  icon: Icon,
  ...props
}) {
  const base = "font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-lg hover:shadow-primary-500/20 active:scale-95",
    secondary: "bg-dark-800 text-dark-100 border border-dark-700 hover:bg-dark-700 hover:border-dark-600",
    outline: "border-2 border-primary-600 text-primary-400 hover:bg-primary-600/10 active:scale-95",
    ghost: "text-dark-300 hover:text-dark-100 hover:bg-dark-800/50",
    danger: "bg-accent-red text-white hover:shadow-lg hover:shadow-red-500/20 active:scale-95"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
    xl: "px-8 py-3.5 text-lg"
  };

  return (
    <motion.button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {isLoading ? (
        <span className="animate-spin">⟳</span>
      ) : (
        <>
          {Icon && <Icon size={16} />}
          {children}
        </>
      )}
    </motion.button>
  );
}
