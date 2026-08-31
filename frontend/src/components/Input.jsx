import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Input({
  label,
  error,
  icon: Icon,
  type = 'text',
  className = '',
  helpText,
  required = false,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(props.defaultValue || props.value || false);

  const handleChange = (e) => {
    setHasValue(e.target.value.length > 0);
    if (props.onChange) props.onChange(e);
  };

  return (
    <div className="w-full space-y-2">
      {label && (
        <motion.label
          className={`block text-sm font-medium transition-colors duration-200 ${
            error
              ? 'text-accent-red'
              : isFocused
              ? 'text-primary-400'
              : 'text-dark-300'
          }`}
          animate={{ y: isFocused || hasValue ? -6 : 0 }}
        >
          {label}
          {required && <span className="text-accent-red ml-1">*</span>}
        </motion.label>
      )}

      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400">
            <Icon size={18} />
          </div>
        )}

        <input
          type={type}
          className={`w-full input-premium ${Icon ? 'pl-10' : ''} ${error ? 'border-accent-red focus:ring-accent-red/20' : ''} ${className}`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={handleChange}
          {...props}
        />
      </div>

      {error && (
        <motion.p
          className="text-xs text-accent-red flex items-center gap-1"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          ✕ {error}
        </motion.p>
      )}

      {helpText && !error && (
        <p className="text-xs text-dark-400">{helpText}</p>
      )}
    </div>
  );
}
