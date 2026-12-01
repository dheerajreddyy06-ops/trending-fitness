/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          DEFAULT: '#D7FF36',
          electric: '#D7FF36',
          dark: '#B2DA14',
          light: '#E6FF7A',
          hover: '#C7F024',
        },
        obsidian: {
          DEFAULT: '#080808',
          deep: '#050506',
          card: '#141518',
          surface: '#1C1E24',
          950: '#050506',
          900: '#080808',
          850: '#101114',
          800: '#141518',
          700: '#1F2229',
        },
        carbon: {
          DEFAULT: '#141518',
          dark: '#0E0F12',
          light: '#1C1E24',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Saira Extra Condensed"', '"Barlow Condensed"', 'sans-serif'],
        headline: ['"Saira Extra Condensed"', '"Barlow Condensed"', 'sans-serif'],
        condensed: ['"Saira Extra Condensed"', '"Barlow Condensed"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
