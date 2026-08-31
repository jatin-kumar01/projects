import React from 'react';

export const Card = ({ children, className = '', hover = true, glow = false, ...props }) => {
  return (
    <div
      className={`bg-dark-900/80 backdrop-blur-xl border border-dark-800/80 rounded-2xl p-6 text-dark-100 shadow-xl transition-all duration-300 ${
        hover ? 'hover:border-indigo-500/30 hover:shadow-indigo-500/5 hover:-translate-y-0.5' : ''
      } ${glow ? 'ring-1 ring-indigo-500/30 shadow-indigo-500/10' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
