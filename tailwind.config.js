/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wedding: {
          burgundy: "#97484f",
          darkred: "#843c44",
          crimson: "#a83f48",
          royalwine: "#743039",
          rose: "#d99a9a",
          rosedeep: "#b0646a",
          softpink: "#e8cbc4",
          blush: "#f8e2db",
          gold: "#c9a878",
          goldlight: "#f3e1c4",
          parchment: "#fffaf5",
          bg: "#fbf2ec",
          cardbg: "#ffffff",
          sand: "#eadbd2",
          ink: "#3f2a2d",
          text: "#4a3336",
          subtext: "#78595a",
        }
      },
      boxShadow: { soft: "0 14px 32px -16px rgb(120 60 62 / 0.45)" },
      fontFamily: {
        sans: ["var(--font-quicksand)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
        script: ["var(--font-great-vibes)", "cursive"],
        cormorant: ["var(--font-cormorant)", "serif"],
      },
    },
  },
  plugins: [],
};
