/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'Consolas', 'monospace'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#171311',
        velvet: '#211B18',
        walnut: '#171311',
        espresso: '#231D1A',
        ivory: '#FAF3E6',
        parchment: '#FAF3E6',
        mist: '#C8BFAF',
        gold: '#E6AE4F',
        crimson: '#D96B6B',
        terracotta: '#D96B6B',
        emerald: '#48B884',
      },
    },
  },
  plugins: [],
};
