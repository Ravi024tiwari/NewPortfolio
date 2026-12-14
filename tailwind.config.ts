import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        muted2: "var(--muted2)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        "inv-bg": "var(--inv-bg)",
        "inv-ink": "var(--inv-ink)",
        "inv-muted": "var(--inv-muted)",
        "inv-line": "var(--inv-line)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
        },
        "card-bg": "var(--card-bg)",
        "card-border": "var(--card-border)",
      },
      fontFamily: {
        sans: ["Archivo", "Plus Jakarta Sans", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
        mono: ["JetBrains Mono", "Geist Mono", "Menlo", "monospace"],
        script: ["Caveat", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
