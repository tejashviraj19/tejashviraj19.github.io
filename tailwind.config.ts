import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#060a10",
          900: "#0a1019",
          850: "#0d1522",
          800: "#111c2c",
          700: "#182740",
        },
        line: { DEFAULT: "#1c2b3f", strong: "#2a4060" },
        signal: { DEFAULT: "#22d3ee", dim: "#0e7490", blue: "#3b82f6" },
        amber: { DEFAULT: "#f5b83d" },
        fg: { DEFAULT: "#e4ecf5", mute: "#8da0b8", dim: "#5d7089" },
      },
      fontFamily: {
        display: ["'Space Grotesk Variable'", "system-ui", "sans-serif"],
        sans: ["'IBM Plex Sans'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      letterSpacing: { label: "0.18em" },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,.35), 0 0 32px -8px rgba(34,211,238,.35)",
      },
    },
  },
  plugins: [],
};
export default config;
