/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7f9',
          100: '#d4ecf1',
          200: '#aedae3',
          300: '#79bfcf',
          400: '#479db2',
          500: '#2d8099',
          600: '#266881',
          700: '#23556a',
          800: '#234758',
          900: '#213c4b',
          950: '#102633',
        },
        accent: {
          50: '#fbf7ed',
          100: '#f5ebcf',
          200: '#ecd49c',
          300: '#e1b863',
          400: '#daa242',
          500: '#cf8a2e',
          600: '#b76c25',
          700: '#985021',
          800: '#7d4022',
          900: '#68361f',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(16, 38, 51, 0.18)',
        card: '0 20px 50px -20px rgba(16, 38, 51, 0.25)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
}
