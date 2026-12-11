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
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        casa: {
          DEFAULT: '#2F6F8F',
          dark: '#245670',
          deeper: '#1A3F54',
          light: '#EBF3F7',
        },
        sand: {
          DEFAULT: '#F8F6F1',
          dark: '#EFECE4',
        },
        cerrado: {
          DEFAULT: '#3D7A5E',
          dark: '#2E6049',
          light: '#ECF4F0',
        },
        terracotta: {
          DEFAULT: '#C86D3B',
          dark: '#A8572B',
          light: '#FDF3EC',
        },
      },
    },
  },
  plugins: [],
};
