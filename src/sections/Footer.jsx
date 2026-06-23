import React from 'react';

export const Footer = () => {
  return (
    <footer className="py-12 text-center text-secondary relative z-10 border-t border-white/20 mt-20">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="font-bold text-foreground">Shaik Ishaq</span> © {new Date().getFullYear()}
        </div>
        <div className="flex gap-6 font-medium text-sm">
          <a href="tel:+919014219629" className="hover:text-accent transition-colors">+91 9014219629</a>
          <a href="mailto:shaikishaq401@gmail.com" className="hover:text-accent transition-colors">shaikishaq401@gmail.com</a>
        </div>
      </div>
    </footer>
  );
};
