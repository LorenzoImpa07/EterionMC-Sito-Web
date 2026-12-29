/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        minecraft: {
          grass: "#5D9C3D",
          dirt: "#8B5A2B",
          stone: "#7A7A7A",
          diamond: "#4AEDD9",
          gold: "#FCEE4B",
          emerald: "#17DD62",
          nether: "#4A0E0E",
          end: "#1A0A2E",
          dark: "#0F0F0F",
          panel: "#1A1A1A",
          border: "#2A2A2A",
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', "cursive"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "mc-block": "4px 4px 0 0 rgba(0,0,0,0.4)",
        "mc-block-hover": "6px 6px 0 0 rgba(0,0,0,0.5)",
        glow: "0 0 20px rgba(23, 221, 98, 0.4)",
        "glow-gold": "0 0 20px rgba(252, 238, 75, 0.4)",
      },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shine": "shine 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
    },
  },
  plugins: [],
};
