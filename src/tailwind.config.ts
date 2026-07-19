import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        sakura: {
          50: '#FFF8FA',
          100: '#F8C8DC',
          200: '#FFD6E0',
          300: '#FFB7C5',
          400: '#FF9AAF',
          500: '#FF8A80',
          600: '#E85D75',
          700: '#C44569',
          800: '#4A4458',
          900: '#2A2035',
          950: '#1A1525',
        },
        lavender: {
          50: '#F5F0F6',
          100: '#E8DFE8',
          200: '#D4C4D8',
          300: '#B0A0B8',
          400: '#8B7E96',
          500: '#6B5E78',
          600: '#4A4458',
          700: '#3A2545',
          800: '#2A2035',
          900: '#1A1525',
        }
      },
      fontFamily: {
        'serif-sc': ['Noto Serif SC', 'serif'],
        'wenkai': ['LXGW WenKai', 'serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.4s ease-out forwards',
        'fade-in': 'fade-in 0.3s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px rgba(255, 183, 197, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(255, 183, 197, 0.3)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
