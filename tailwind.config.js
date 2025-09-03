/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#111111',
        subtle: '#f7f7f7',
      },
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
}
