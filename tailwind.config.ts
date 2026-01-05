// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          light: "#F5F3EE", // fondo beige claro
          dark:  "#E9E4DA", // beige más intenso
        },
        brand: {
          50:  "#FAF5F0",
          100: "#F2E9DD",
          200: "#E8DCC6",
          400: "#C1A57C",   // tono madera cálida
          600: "#8D6B45",
          800: "#5A422D",
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],   // Manrope
        serif: ['var(--font-serif)'], // Playfair Display
      },
    },
  },
  plugins: [],
};

export default config;
