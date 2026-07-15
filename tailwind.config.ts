import type { Config } from "tailwindcss";

/**
 * NWSE design tokens.
 *
 * Palette: deep, cinematic darks (ink / pine) against a warm off-white
 * (bone), with one restrained warm accent (clay) reserved for calls to
 * action. Everything else stays quiet on purpose.
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1517",
        pine: {
          DEFAULT: "#14333A",
          deep: "#0E2429",
        },
        mist: "#8FA6A9",
        bone: "#F4F1EB",
        clay: {
          DEFAULT: "#C4693B",
          dark: "#A9552C",
        },
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 6vw, 4.75rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4.5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        prose: "42rem",
        wide: "78rem",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
