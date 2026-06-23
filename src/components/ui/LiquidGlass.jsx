import React from 'react';
import { twMerge } from 'tailwind-merge';

export const LiquidGlass = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={twMerge('liquid-glass p-8', className)} 
      {...props}
    >
      {children}
    </div>
  );
};
