/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{njk,md,html,js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        accent: 'var(--accent)',
        'accent-foreground': 'var(--accent-foreground)',
        sage: {
          50: '#f4f6f5',
          100: '#e5ebe8',
          200: '#ccd8d3',
          300: '#a7beb6',
          400: '#7e9e95',
          500: '#608479',
          600: '#4b695f',
          700: '#3e544d',
          800: '#344540',
          900: '#2d3a36',
          950: '#161f1c',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        blob: {
          '0%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
          '33%': {
            transform: 'translate(30px, -50px) scale(1.1)',
          },
          '66%': {
            transform: 'translate(-20px, 20px) scale(0.9)',
          },
          '100%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
        }
      }
    },
  },
  plugins: [],
}
