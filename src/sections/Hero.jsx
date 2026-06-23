import React from 'react';
import { motion } from 'framer-motion';
import { ClayButton } from '../components/ui/ClayButton';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-32 pb-20 px-6 relative">
      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full mb-8 overflow-hidden clay-element border-4 border-white/60 relative group">
            <img src="/profile.jpeg" alt="Shaik Ishaq" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
          </div>
          <h2 className="text-xl md:text-2xl text-secondary font-medium mb-6">Software Developer</h2>
          <h1 className="text-6xl md:text-[88px] font-bold tracking-tight text-foreground leading-[1.1] mb-8 text-balance">
            Crafting Digital <br/> Experience & Innovation
          </h1>
          <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-12">
            Hi, I'm Shaik Ishaq. I build scalable applications, automate workflows with AI, and design premium web interfaces.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <ClayButton as="a" href="#projects">
              View Projects <ArrowRight size={20} />
            </ClayButton>
            <a href="#contact" className="px-8 py-4 rounded-full font-semibold text-foreground hover:bg-white/30 transition-colors border border-white/45 backdrop-blur-md">
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
