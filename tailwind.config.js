/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bakery: {
          50: '#fffdf5',
          100: '#faf4e6',
          200: '#f5e7c8',
          300: '#edd298',
          400: '#e2b561',
          500: '#d49b27',
          600: '#b87c1c',
          700: '#935c19',
          800: '#794a1b',
          900: '#643d1a',
          950: '#391e0c',
        },
        cream: {
          light: '#FFFDF7',
          DEFAULT: '#F9F5EC',
          dark: '#EFE7D8',
        },
        maroon: {
          DEFAULT: '#901C1C',
          dark: '#6B1212',
          light: '#B82424',
        },
        gold: {
          light: '#F7C85C',
          DEFAULT: '#D49B27',
          dark: '#B4811B',
        },
        chocolate: {
          light: '#4A2C1D',
          DEFAULT: '#3D2314',
          dark: '#2A160A',
        }
      },
      fontFamily: {
        devanagari: ['"Mukta"', '"Noto Sans Devanagari"', 'sans-serif'],
        english: ['"Poppins"', '"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'bakery': '0 10px 30px -5px rgba(61, 35, 20, 0.1)',
        'bakery-lg': '0 20px 40px -10px rgba(61, 35, 20, 0.2)',
        'glow-gold': '0 0 25px rgba(212, 155, 39, 0.3)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
