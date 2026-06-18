import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#d9e6ff",
          200: "#bcd3ff",
          300: "#8fb6ff",
          400: "#5b8dff",
          500: "#3563eb",
          600: "#1f47d1",
          700: "#1b39a8",
          800: "#1c3285",
          900: "#1d2e69",
          950: "#141d44",
        },
        ink: {
          50: "#f6f7f9",
          100: "#eceef2",
          200: "#d4d8e0",
          300: "#aeb5c4",
          400: "#828ca3",
          500: "#636e88",
          600: "#4e5770",
          700: "#40475c",
          800: "#383d4e",
          900: "#1f2433",
          950: "#13161f",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06)",
        card: "0 4px 16px -4px rgba(16,24,40,0.08), 0 2px 6px -2px rgba(16,24,40,0.05)",
        pop: "0 12px 40px -8px rgba(16,24,40,0.18)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-in": { from: { opacity: "0", transform: "translateY(4px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "scale-in": { from: { opacity: "0", transform: "scale(0.97)" }, to: { opacity: "1", transform: "scale(1)" } },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "scale-in": "scale-in 0.18s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
