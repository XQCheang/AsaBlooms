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
        bloom: {
          50:  "#f5f9f0",
          100: "#e8f3dc",
          200: "#d1e7b9",
          300: "#afd48a",
          400: "#8abb5e",
          500: "#6ba03f",
          600: "#527f2f",
          700: "#406427",
          800: "#344f22",
          900: "#2c421e",
          950: "#14230d",
        },
        sand: {
          50:  "#faf8f2",
          100: "#f3efe0",
          200: "#e8dfc2",
          300: "#d9c99a",
          400: "#c9b070",
          500: "#bb9a52",
          600: "#a47e42",
          700: "#896537",
          800: "#705330",
          900: "#5c452b",
        }
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
