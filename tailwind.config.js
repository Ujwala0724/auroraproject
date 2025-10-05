/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        aurora: {
          darkBlue: '#0a1628',
          deepBlue: '#1a2847',
          purple: '#6b46c1',
          violet: '#9333ea',
          neonPink: '#ff006e',
          neonBlue: '#00f5ff',
          neonGreen: '#39ff14',
          neonPurple: '#bc13fe',
          moonWhite: '#f8f9fa',
          starGold: '#ffd700',
        },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'aurora': 'aurora 8s ease-in-out infinite',
        'twinkle': 'twinkle 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.2)' },
        },
        aurora: {
          '0%, 100%': { opacity: '0.3', transform: 'translateX(0%)' },
          '50%': { opacity: '0.6', transform: 'translateX(10%)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
