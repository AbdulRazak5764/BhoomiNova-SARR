/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          50: '#f2fbf5',
          100: '#e1f6e8',
          200: '#c3ecd4',
          300: '#94ddb6',
          400: '#5ec691',
          500: '#38a975',
          600: '#28875c',
          700: '#226d4c',
          800: '#1e563d',
          900: '#194733',
        }
      }
    },
  },
  plugins: [],
}
