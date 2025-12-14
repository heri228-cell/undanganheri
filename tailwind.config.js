/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['var(--font-serif)', 'serif'],
        'poppins': ['var(--font-poppins)', 'sans-serif'],
      },
      colors: {
        'gold': '#d4a373',
      }
    },
  },
  plugins: [],
}
