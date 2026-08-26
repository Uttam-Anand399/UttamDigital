/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dae4f4',
          200: '#b8cce8',
          300: '#8aaad6',
          400: '#5a82bf',
          500: '#3a64a8',
          600: '#2a4d8a',
          700: '#1f3d6e',
          800: '#152847',
          900: '#0a1a3f',
          950: '#050f24',
        },
        electric: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd3ff',
          300: '#8eb6ff',
          400: '#5a8eff',
          500: '#3a6bff',
          600: '#1f4ef5',
          700: '#1a3ee0',
          800: '#1c36b4',
          900: '#1d328e',
          950: '#162057',
        },
        gold: {
          50: '#fefbe8',
          100: '#fdf5c6',
          200: '#fae98a',
          300: '#f7d74d',
          400: '#f4c424',
          500: '#e8a810',
          600: '#cb8308',
          700: '#a75f09',
          800: '#874a0e',
          900: '#723c10',
          950: '#421f06',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 8px -2px rgba(10, 26, 63, 0.08), 0 4px 16px -4px rgba(10, 26, 63, 0.06)',
        'card-hover': '0 8px 24px -8px rgba(10, 26, 63, 0.15), 0 16px 48px -16px rgba(10, 26, 63, 0.12)',
        'premium': '0 20px 60px -20px rgba(10, 26, 63, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.3s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
