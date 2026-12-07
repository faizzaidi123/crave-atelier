/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Syne"', 'sans-serif'],
        sans: ['"DM Sans"', '"Inter"', 'sans-serif'],
      },
      colors: {
        charcoal: {
          950: '#09090B',
          900: '#111114',
          800: '#1A1A1F',
          700: '#26262E',
        },
        cream: {
          50: '#FDFBF7',
          100: '#F8F4EC',
          200: '#EFE7D8',
        },
        brand: {
          orange: '#FF5722',
          coral: '#FF7043',
          tomato: '#E53935',
          lime: '#84CC16',
          gold: '#F59E0B',
        },
      },
      boxShadow: {
        glass: '0 20px 50px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.18)',
        'glass-light': '0 20px 45px rgba(17, 17, 20, 0.08), inset 0 1px 1px rgba(255, 255, 255, 0.8)',
        clay: 'inset 4px 4px 8px rgba(255, 255, 255, 0.35), inset -6px -6px 12px rgba(0, 0, 0, 0.25), 0 14px 28px rgba(255, 87, 34, 0.25)',
        neu: '6px 6px 14px rgba(0, 0, 0, 0.35), -4px -4px 10px rgba(255, 255, 255, 0.05)',
        'neu-light': '5px 5px 12px rgba(180, 170, 155, 0.35), -5px -5px 12px rgba(255, 255, 255, 0.9)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7.5s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.45, transform: 'scale(1)' },
          '50%': { opacity: 0.85, transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
};
