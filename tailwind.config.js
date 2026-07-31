/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: "#D4A04A",
          "gold-light": "#E8C36A",
          "gold-dark": "#A07A2E",
          cream: "#F0E4C2",
          "cream-soft": "#FAF3DD",
          ink: "#0A0A0A",
          "ink-soft": "#141414",
          "ink-card": "#1C1C1C",
          "ink-line": "#2A2A2A",
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Bebas Neue"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 30px rgba(212, 160, 74, 0.25)',
        'gold-glow-strong': '0 0 40px rgba(212, 160, 74, 0.4)',
      },
    },
  },
  plugins: [],
}
