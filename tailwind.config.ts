import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          DEFAULT: "#C9A962",
          light: "#E8D5B0",
          dark: "#9A7844",
          pale: "#F5EDD8",
        },
        rose: {
          DEFAULT: "#D4A0A0",
          blush: "#F9EEEA",
          dusty: "#C49090",
          deep: "#9E6B6B",
        },
        cream: {
          50: "#FFFCF8",
          100: "#FBF6EF",
          200: "#F5EBE0",
        },
        ivory: {
          50: "#FFFCF8",
          100: "#FBF6EF",
          200: "#F5EBE0",
        },
        wine: {
          DEFAULT: "#6B4C4F",
          deep: "#4A3336",
        },
        charcoal: {
          DEFAULT: "#3D2E2E",
          soft: "#6B5A5A",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(107, 76, 79, 0.1)",
        card: "0 8px 40px -12px rgba(154, 120, 68, 0.18)",
        gold: "0 4px 20px -4px rgba(201, 169, 98, 0.35)",
      },
      backgroundImage: {
        "wedding-page":
          "linear-gradient(180deg, #FFFCF8 0%, #F9EEEA 40%, #FBF6EF 100%)",
        "wedding-hero":
          "linear-gradient(135deg, #F9EEEA 0%, #FFFCF8 50%, #F5EDD8 100%)",
        "wedding-gold":
          "linear-gradient(135deg, #9A7844 0%, #C9A962 50%, #E8D5B0 100%)",
        "wedding-rose":
          "linear-gradient(135deg, #F9EEEA 0%, #F5E6E0 50%, #E8D5CF 100%)",
        "wedding-wine":
          "linear-gradient(160deg, #4A3336 0%, #6B4C4F 50%, #9E6B6B 100%)",
        "wedding-pricing":
          "linear-gradient(160deg, #F5EDD8 0%, #F9EEEA 50%, #FFFCF8 100%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
