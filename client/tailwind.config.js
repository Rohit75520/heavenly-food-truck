/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'chaco-red': '#B91C1C',
        'midnight-slate': '#0F172A',
        'vintage-gold': '#D97706',
        'vanilla-cream': '#FFF7ED',
        'espresso': '#451a03',
      },
    },
  },
  plugins: [],
}
