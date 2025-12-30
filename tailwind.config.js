/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'stack-orange': '#F58435', // El naranja de acción
        'stack-dark': '#0D0D0D',   // El negro premium
      },
    },
  },
  plugins: [],
}