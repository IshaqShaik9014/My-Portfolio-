import React from 'react';
import { motion } from 'framer-motion';
import { LiquidGlass } from '../components/ui/LiquidGlass';

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <LiquidGlass className="md:p-16 flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3">
              <h2 className="text-4xl font-bold mb-6 text-foreground">About Me</h2>
              <div className="w-20 h-1 bg-accent rounded-full mb-6"></div>
            </div>
            <div className="md:w-2/3 space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                I am a passionate software developer currently pursuing my Bachelor's of Technology in Information Technology at DVR & HS MIC College of Technology (2023-2027), where I serve as the Tech Lead in Algorand.
              </p>
              <p>
                My expertise lies in the MERN Stack and AI Automation. I thrive on translating complex problems into elegant, scalable, and premium user experiences. Whether it's building decentralized applications, optimizing backends, or designing stunning frontends, I bring a handcrafted touch to every project.
              </p>
            </div>
          </LiquidGlass>
        </motion.div>
      </div>
    </section>
  );
};
