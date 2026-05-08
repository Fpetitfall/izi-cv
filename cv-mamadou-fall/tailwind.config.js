/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A14", // Vide
        foreground: "#F0EFF4", // Fantôme
        accent: "#7B61FF", // Violet
        dark: "#18181B", // Graphite
        muted: "#8A8A93",
      },
      fontFamily: {
        sora: ["Sora", "sans-serif"],
        instrument: ["Instrument Serif", "serif"],
        fira: ["Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
}
