import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  'React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 
  'Redux', 'Zustand', 'Redis', 'n8n', 'Kotlin', 'Firebase', 'Blockchain'
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className="text-4xl font-bold mb-4 text-foreground">Tech Stack</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-16"></div>

          <div className="flex flex-wrap justify-center gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="clay-element px-6 py-3 rounded-full text-foreground font-semibold flex items-center gap-2 cursor-default"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <span className="w-2 h-2 rounded-full bg-accent"></span>
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
