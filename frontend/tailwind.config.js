/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#07090A', panel: '#111516', line: '#25302d', lime: '#B8F36B', lilac: '#B89CFF', fog: '#8A9691' },
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Space Grotesk', 'sans-serif'] },
      boxShadow: { glow: '0 0 32px rgba(184,243,107,.12)' },
    },
  },
  plugins: [],
}
