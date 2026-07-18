/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7f4',
          100: '#e8ece6',
          200: '#cdd6cb',
          300: '#a8bba6',
          400: '#7d9678',
          500: '#5b7a56',
          600: '#466044',
          700: '#384d38',
          800: '#2e3e2f',
          900: '#283529',
          950: '#161f17',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
