import React from 'react';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

export const ClayButton = ({ children, className = '', as = 'button', href, ...props }) => {
  const Component = as === 'a' ? motion.a : motion.button;
  
  return (
    <Component
      href={href}
      className={twMerge(
        'clay-element px-8 py-4 rounded-full font-semibold text-foreground text-center inline-flex items-center justify-center gap-2 transition-shadow duration-300 hover:shadow-2xl',
        className
      )}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </Component>
  );
};
