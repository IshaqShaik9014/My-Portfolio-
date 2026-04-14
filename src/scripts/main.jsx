import Lenis from 'lenis';
import Swiper from 'swiper';
import { EffectCards, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import React from 'react';
import { createRoot } from 'react-dom/client';
import ContactForm from './ContactForm';

// Styles
import '../styles/global.css';

// Initialize Lenis Smooth Scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

document.addEventListener('DOMContentLoaded', () => {

  // Theme Toggle Logic
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-toggle-icon');
  const html = document.documentElement;

  const updateIcon = () => {
    if (html.classList.contains('dark')) {
      themeIcon.innerHTML = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>';
    } else {
      themeIcon.innerHTML = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';
    }
  };

  updateIcon();

  themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    updateIcon();
  });

  // Initialize Swiper with EffectCards
  const swiper = new Swiper('.projects-swiper', {
    modules: [EffectCards, Navigation],
    effect: 'cards',
    grabCursor: true,
    navigation: {
      nextEl: '.swiper-button-next-custom',
      prevEl: '.swiper-button-prev-custom',
    },
  });

  // Setup Intersection Observers for simple reveals
  const filterSections = document.querySelectorAll('.filter-section');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('opacity-100', 'translate-y-0');
        entry.target.classList.remove('opacity-0', 'translate-y-10');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  filterSections.forEach(section => {
    section.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-1000', 'ease-out');
    observer.observe(section);
  });

  // Mount React Contact Form
  const contactRootElement = document.getElementById('contact-form-root');
  if (contactRootElement) {
    const root = createRoot(contactRootElement);
    root.render(<ContactForm />);
  }

});
