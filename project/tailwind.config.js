/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#04060f',
          900: '#060b1c',
          800: '#0a1228',
          700: '#0f1a38',
          600: '#16244c',
        },
        royal: {
          900: '#1a0b33',
          800: '#2a1250',
          700: '#3d1c6e',
          600: '#552a91',
          500: '#6d3ab0',
        },
        cosmic: {
          950: '#020207',
          900: '#05050d',
        },
        gold: {
          300: '#f0dcae',
          400: '#e5c878',
          500: '#d4af5e',
          600: '#b8923f',
          700: '#96712e',
          800: '#6f5420',
        },
        antique: '#c9a24b',
        champagne: '#f3e6c8',
        ivory: '#f7f2e7',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', '"Segoe UI"', 'sans-serif'],
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        glowPulse: 'glowPulse 3s ease-in-out infinite',
        'spin-slow': 'spinSlow 90s linear infinite',
        'spin-slower': 'spinSlow 160s linear infinite reverse',
        marquee: 'marquee 45s linear infinite',
      },
    },
  },
  plugins: [],
};
