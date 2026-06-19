/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#09090b',
        neonCyan: '#00f0ff',
        neonPurple: '#a855f7',
      },
    },
  },
  plugins: [],
}