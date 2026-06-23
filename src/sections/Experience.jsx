import React from 'react';
import { motion } from 'framer-motion';
import { LiquidGlass } from '../components/ui/LiquidGlass';

const experiences = [
  {
    title: 'MERN Stack Development',
    company: 'Projects & Freelance',
    description: 'Developed and maintained applications using MongoDB, Express.js, React, Node.js, enhancing scalability and performance. Implemented advanced state management with Next.js, Redux, and Zustand. Optimized backend systems via Redis caching.',
  },
  {
    title: 'AI Automation',
    company: 'Workflows & Integration',
    description: 'Developed automated workflows using n8n to streamline processes. Leveraged AI tools such as Claude Code, Antigravity, and Codex to design scalable applications with robust performance.',
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Professional Experience</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative flex flex-col md:flex-row gap-8 items-start">
                <div className="hidden md:flex flex-col items-center mt-2">
                  <div className="w-4 h-4 rounded-full clay-element"></div>
                  {index !== experiences.length - 1 && (
                    <div className="w-[2px] h-32 bg-white/40 mt-4 rounded-full shadow-[inset_1px_1px_2px_rgba(0,0,0,0.1)]"></div>
                  )}
                </div>
                
                <LiquidGlass className="flex-1 w-full transform hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{exp.title}</h3>
                  <div className="text-accent font-medium mb-4">{exp.company}</div>
                  <p className="text-secondary leading-relaxed">
                    {exp.description}
                  </p>
                </LiquidGlass>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
