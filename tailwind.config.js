/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cyber: {
          base: '#070b14',
          surface: '#0f172a',
          cyan: '#22d3ee',
          purple: '#a78bfa',
        },
      },
    },
  },
  plugins: [],
};
