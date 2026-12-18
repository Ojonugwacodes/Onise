/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fffdf8',
        ink: '#131313',
        brand: {
          DEFAULT: '#203f30',
          dark: '#001d21',
          muted: '#4a5b50',
        },
        lavender: '#cdcbff',
        lime: '#e0ff82',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
