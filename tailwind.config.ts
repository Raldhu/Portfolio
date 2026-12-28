import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Phone screen colours, set per app by [data-palette] in globals.css.
      colors: {
        screen: "var(--screen)",
        panel: "var(--panel)",
        strong: "var(--strong)",
        accent: "var(--accent)",
        onaccent: "var(--on-accent)",
        ink: "var(--ink)",
        muted: "var(--muted)",
      },
    },
  },
  plugins: [],
};

export default config;
