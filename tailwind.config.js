/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3A5A40",
        accent: "#A3B18A",
        background: "#F7F9F5",
      },
    },
  },
  plugins: [],
}