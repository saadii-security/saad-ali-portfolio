/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'squad-green': '#a3e635', // Lime-400 ish
        'squad-black': '#1a1a1a', 
        'squad-grey': '#f3f4f6',
        'squad-blue': '#7dd3fc', // Light blue for that one card
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem', // Super rounded
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
