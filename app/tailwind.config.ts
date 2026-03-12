import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#0F172A",
        primary: "#2563EB",
        accent: "#22C55E",
        background: "#F8FAFC",
      },
    },
  },
  plugins: [],
};

export default config;