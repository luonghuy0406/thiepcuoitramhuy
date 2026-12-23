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
          burgundy: "#b16964",
          darkred: "#8b2f30",
          crimson: "#a33f3d",
          royalwine: "#7a1c1a",
          rose: "#e49696",
          softpink: "#dfbaba",
          blush: "#fcd5ce",
          gold: "#d4af37",
          goldlight: "#f5d082",
          parchment: "#fffdfa",
          bg: "#f9f1ef",
          cardbg: "#ffffff",
          sand: "#dbc8c1",
          ink: "#2b2727",
          text: "#3b3232",
          subtext: "#666666",
        }
      },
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
