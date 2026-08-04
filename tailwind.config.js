/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#3b82f6',
          DEFAULT: '#1e3a8a', // Dark blue primary color
          dark: '#172554',
        },
        accent: {
          DEFAULT: '#ea580c', // Small orange accent button
          hover: '#c2410c',
        },
        customGray: {
          light: '#f8fafc', // Light gray cards
          DEFAULT: '#f1f5f9',
          dark: '#cbd5e1',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.025)',
        card: '0 10px 15px -3px rgba(30, 58, 138, 0.03), 0 4px 6px -2px rgba(30, 58, 138, 0.02)',
      }
    },
  },
  plugins: [],
}
