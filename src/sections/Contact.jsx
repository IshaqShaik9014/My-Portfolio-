import React from 'react';
import { motion } from 'framer-motion';
import { LiquidGlass } from '../components/ui/LiquidGlass';
import { ClayButton } from '../components/ui/ClayButton';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative z-10">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <LiquidGlass className="md:p-12 text-center">
            <h2 className="text-4xl font-bold mb-6 text-foreground">Get In Touch</h2>
            <p className="text-secondary mb-12 max-w-lg mx-auto text-lg">
              Currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <form action="https://formsubmit.co/shaikishaq401@gmail.com" method="POST" className="flex flex-col gap-6 max-w-md mx-auto text-left">
              <input type="hidden" name="_subject" value="New Portfolio Message" />
              
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-secondary mb-2 pl-4">Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  className="bg-white/40 border border-white/60 focus:outline-none focus:ring-2 focus:ring-accent rounded-full px-6 py-4 shadow-inner text-foreground placeholder-secondary/50 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-secondary mb-2 pl-4">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  className="bg-white/40 border border-white/60 focus:outline-none focus:ring-2 focus:ring-accent rounded-full px-6 py-4 shadow-inner text-foreground placeholder-secondary/50 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-secondary mb-2 pl-4">Message</label>
                <textarea 
                  name="message" 
                  required 
                  rows="4"
                  className="bg-white/40 border border-white/60 focus:outline-none focus:ring-2 focus:ring-accent rounded-[28px] px-6 py-4 shadow-inner text-foreground placeholder-secondary/50 transition-all resize-none"
                  placeholder="Hello!"
                ></textarea>
              </div>

              <ClayButton type="submit" className="mt-4 w-full">
                Send Message
              </ClayButton>
            </form>
          </LiquidGlass>
        </motion.div>
      </div>
    </section>
  );
};
