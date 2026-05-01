/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        rose: {
          blush: '#FFF4F7',
          light: '#F7C8D4',
          medium: '#F4AFC2',
          deep: '#C98691',
          text: '#3A252B',
        },
        grey: {
          main: '#2F3033',
          secondary: '#3B3B3F',
          warm: '#E8E2DC',
          accent: '#CBBBA7',
        },
        ivory: {
          light: '#FFF8EF',
          champagne: '#F8EFE3',
          text: '#332C27',
        },
      },
    },
  },
  plugins: [],
}
