
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg:"#0b0f1c", neon1:"#7c83ff", neon2:"#a855f7", accent:"#22d3ee" },
      boxShadow: { neon: "0 0 24px rgba(124,131,255,.28)" }
    },
    fontFamily: { jakarta: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"] }
  },
  darkMode: "class",
  plugins: [],
};
