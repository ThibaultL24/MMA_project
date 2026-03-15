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
        fmmaf: {
          bg: "#0b0b0b",
          "bg-soft": "#111111",
          "bg-card": "#111111",
          surface: "#161616",
          "bg-elevated": "#161616",
          accent: "#00ff9c",
          "accent-soft": "#6dffbf",
          "accent-muted": "#6dffbf",
          "accent-hover": "#00e68a",
          "text-primary": "#ffffff",
          "text-soft": "#cfcfcf",
          "text-muted": "#8a8a8a",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        body: ["var(--font-lato)", "system-ui", "sans-serif"],
        hero: ["var(--font-anton)", "system-ui", "sans-serif"],
        cinema: ["var(--font-cinema)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "da-sm": "12px",
        "da-md": "18px",
        "da-lg": "24px",
      },
      transitionTimingFunction: {
        "da": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        "da": "220ms",
      },
      boxShadow: {
        "da-soft": "0 10px 30px rgba(0, 0, 0, 0.35)",
        "da-glow": "0 0 24px rgba(0, 255, 156, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
