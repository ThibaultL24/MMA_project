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
          bg: "var(--fmmaf-bg)",
          "bg-soft": "var(--fmmaf-bg-soft)",
          "bg-card": "var(--fmmaf-bg-card)",
          surface: "var(--fmmaf-surface)",
          "bg-elevated": "var(--fmmaf-bg-elevated)",
          accent: "var(--fmmaf-accent)",
          "accent-soft": "var(--fmmaf-accent-soft)",
          "accent-hover": "var(--fmmaf-accent-hover)",
          "accent-muted": "var(--fmmaf-accent-muted)",
          "text-primary": "var(--fmmaf-text-primary)",
          "text-soft": "var(--fmmaf-text-soft)",
          "text-muted": "var(--fmmaf-text-muted)",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        body: ["var(--font-lato)", "system-ui", "sans-serif"],
        hero: ["var(--font-anton)", "system-ui", "sans-serif"],
        "hero-v2": ["var(--font-hero-v2)", "var(--font-anton)", "system-ui", "sans-serif"],
        cinema: ["var(--font-cinema)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "da-sm": "var(--fmmaf-radius-sm)",
        "da-md": "var(--fmmaf-radius-md)",
        "da-lg": "var(--fmmaf-radius-lg)",
      },
      transitionTimingFunction: {
        da: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        da: "220ms",
      },
      boxShadow: {
        "da-soft": "var(--fmmaf-shadow-soft)",
        "da-glow": "0 0 24px var(--fmmaf-accent-glow)",
      },
    },
  },
  plugins: [],
};

export default config;
