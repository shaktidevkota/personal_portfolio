/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08090b',
        panel: '#101317',
        panel2: '#15181d',
        jade: {
          DEFAULT: '#2bb489',
          dim: '#1c7a5c',
          bright: '#3fd6a6',
        },
        steel: '#8b95a1',
        edge: '#d8dccb',
        crimson: '#a33b34',
        ivory: '#f2f1ea',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(216,220,203,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(216,220,203,0.035) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
