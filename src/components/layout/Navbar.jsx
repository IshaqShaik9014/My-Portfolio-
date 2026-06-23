import React from 'react';
import { motion } from 'framer-motion';

export const Navbar = () => {
  return (
    <div className="fixed top-6 left-0 w-full z-50 flex justify-center pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-auto pointer-events-auto"
      >
        <div className="liquid-glass rounded-full px-8 py-4 flex gap-8 md:gap-16 items-center shadow-glass backdrop-blur-[24px] bg-white/20 border border-white/45">
          <div className="font-sans font-bold tracking-tight text-xl text-foreground">
            Ishaq.
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-foreground">
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#experience" className="hover:text-accent transition-colors">Experience</a>
            <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>
          <a href="#contact" className="text-sm font-semibold text-accent hover:text-foreground transition-colors">
            Let's Talk
          </a>
        </div>
      </motion.nav>
    </div>
  );
};
