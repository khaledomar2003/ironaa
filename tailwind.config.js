/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0a1929',
          dark: '#051422',
          light: '#1a2f47',
        },
        cyan: {
          DEFAULT: '#00d9ff',
          light: '#33e1ff',
          dark: '#00b8d9',
        },
        purple: {
          DEFAULT: '#9d4edd',
          light: '#b77ee8',
          dark: '#7b2cbf',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

