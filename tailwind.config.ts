import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#081426",
          900: "#0B1B32",
          800: "#122645",
          700: "#1B365D",
        },
        gold: {
          300: "#E8C77B",
          400: "#D4AF37",
          500: "#C5A028",
          600: "#A68216",
        },
        ivory: {
          50: "#FAF8F5",
          100: "#F4F0E8",
          200: "#E8E1D3",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(212, 175, 55, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(212, 175, 55, 0.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
