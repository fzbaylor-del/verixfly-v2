/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'verix-bg': '#F5F0E8',
        'verix-text': '#1A1A14',
        'verix-gold': '#FFD966',
        'verix-olive': '#5C6B2E',
      }
    },
  },
  plugins: [],
}
