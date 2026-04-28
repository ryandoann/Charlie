import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0a0b0d",
          subtle: "#101216",
          raised: "#15181d",
          hover: "#1b1f25",
        },
        border: {
          DEFAULT: "#23272f",
          subtle: "#1a1d23",
        },
        ink: {
          DEFAULT: "#e7e9ee",
          muted: "#9aa3af",
          faint: "#5b6471",
        },
        accent: {
          DEFAULT: "#7cf2c8",
          dim: "#2f7a5f",
        },
        signal: {
          good: "#42d392",
          ok: "#f0c674",
          warn: "#f59e6a",
          bad: "#ef6b6b",
          info: "#7aa2f7",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Inter", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.1rem",
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.02) inset, 0 8px 24px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
