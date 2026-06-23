/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F6FBFA',
        foreground: '#0F1413',
        accent: '#3D7A70',
        'accent-hover': '#2E6058',
        secondary: '#4B5856',
        'clay-highlight': '#E6F2F0',
        'clay-shadow': '#2D5D56',
      },
      fontFamily: {
        sans: ['SF Pro Display', 'Inter', 'Manrope', 'sans-serif'],
      },
      borderRadius: {
        'glass': '28px',
        'card': '32px',
      },
      boxShadow: {
        'glass': '0 10px 30px rgba(0,0,0,.06), inset 0 1px 0 rgba(255,255,255,.6)',
        'clay': '8px 8px 20px rgba(45,93,86,.12), -8px -8px 20px rgba(255,255,255,.9), inset 2px 2px 4px rgba(255,255,255,.6), inset -2px -2px 4px rgba(45,93,86,.06)',
      }
    },
  },
  plugins: [],
}
