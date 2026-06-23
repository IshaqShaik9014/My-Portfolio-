import React from 'react';
import { motion } from 'framer-motion';
import { LiquidGlass } from '../components/ui/LiquidGlass';
import { Code2, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Site',
    tech: 'React, Node.js, MongoDB, Stripe',
    description: 'A full-featured e-commerce platform integrating Stripe, Razorpay, and a multi-admin panel.',
    link: '#',
    image: '/ecommerce.png'
  },
  {
    title: 'Automation Tool',
    tech: 'Next.js, n8n, React Native',
    description: 'Cross-platform automation tooling allowing seamless integration via web and mobile apps.',
    link: '#',
    image: '/ai-automation.png'
  },
  {
    title: 'Bus Tracker Mobile App',
    tech: 'Kotlin, Firebase',
    description: 'Smartphone-only bus tracking system built without IoT devices, utilizing Firebase real-time database.',
    link: '#',
    image: '/bus-tracker.png'
  },
  {
    title: 'GIGO - Decentralized Ride Sharing',
    tech: 'Blockchain, Web3',
    description: 'Built and shipped a decentralized ride-sharing platform. Reached top 10 finalist at Algorand India Dev Retreat.',
    link: 'https://gigo-dapp.vercel.app/',
    image: '/gigo.png'
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Featured Projects</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <LiquidGlass key={index} className="flex flex-col group hover:-translate-y-2 transition-transform duration-400">
                <div className="aspect-video bg-white/30 rounded-[18px] mb-6 shadow-inner flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent z-10 pointer-events-none"></div>
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <span className="text-accent/40 font-bold text-4xl">SI</span>
                  )}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
                <div className="text-accent text-sm font-semibold mb-4 bg-white/40 inline-flex px-3 py-1 rounded-full shadow-inner w-fit">
                  {project.tech}
                </div>
                <p className="text-secondary leading-relaxed mb-8 flex-1">
                  {project.description}
                </p>
                <div className="flex gap-4 mt-auto">
                  <a href={project.link} className="clay-element w-10 h-10 rounded-full flex items-center justify-center text-accent hover:text-foreground transition-colors hover:scale-105">
                    <ExternalLink size={18} />
                  </a>
                  <a href="#" className="clay-element w-10 h-10 rounded-full flex items-center justify-center text-accent hover:text-foreground transition-colors hover:scale-105">
                    <Code2 size={18} />
                  </a>
                </div>
              </LiquidGlass>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
