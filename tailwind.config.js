/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#000000',
        'dlighter': '#050505',
        'pblue': '#4F46E5',
        'pcyan': '#06B6D4',
        'ppurple': '#A855F7',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, var(--tw-gradient-stops))',
        'cyber-gradient': 'linear-gradient(135deg, #4F46E5 0%, #06B6D4 50%, #A855F7 100%)',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
