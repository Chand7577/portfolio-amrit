import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#070708",
          glass: "#070708e6",
        },
        surface: {
          DEFAULT: "#18181b",
          card: "#18181b",
          elevated: "#27272a",
          border: "#27272a",
          borderHover: "#3f3f46",
        },
        accent: {
          DEFAULT: "#eafe7c",
          lime: "#eafe7c",
          limeHover: "#e4fe71",
          emerald: "#36d387",
          cyan: "#47c5ee",
          rose: "#ff5353",
        },
        editorial: {
          white: "#ffffff",
          display: "#f4f4f5",
          secondary: "#d4d4d8",
          body: "#a1a1aa",
          muted: "#71717a",
          dark: "#070708",
          black: "#000000",
          border: "#27272a",
          accent: "#eafe7c",
        },
      },
      fontFamily: {
        serif: ["'Instrument Serif'", "Georgia", "Cambria", "serif"],
        heading: ["'Instrument Serif'", "Georgia", "Cambria", "serif"],
        body: [
          "Graphik",
          "-apple-system",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Oxygen-Sans",
          "Ubuntu",
          "Cantarell",
          "Helvetica Neue",
          "Plus Jakarta Sans",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
