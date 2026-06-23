import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette (from brand board) — layered dark surfaces
        ink: {
          DEFAULT: "#0A0F14", // base background
          50: "#0E141B", // surface 1 (cards)
          100: "#11181F", // surface 2 (raised)
          200: "#16202A", // surface 3 (hover / inputs)
          900: "#06090C", // deepest (footer / wells)
        },
        teal: {
          DEFAULT: "#008783", // deep teal
          deep: "#006F6C",
          glow: "#36E3D9", // bright turquoise accent
        },
        mist: "#E6EBEF", // primary light text
        cloud: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Type scale with paired line-heights + tracking
        "display-xl": ["clamp(2.75rem,6.5vw,5rem)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem,5vw,3.75rem)", { lineHeight: "1.04", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem,3.4vw,2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "heading": ["clamp(1.25rem,2vw,1.5rem)", { lineHeight: "1.2", letterSpacing: "-0.005em" }],
        "lead": ["clamp(1rem,1.4vw,1.2rem)", { lineHeight: "1.6" }],
      },
      letterSpacing: {
        label: "0.28em",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(54,227,217,0.18), 0 12px 40px -12px rgba(54,227,217,0.28)",
        "glow-lg": "0 0 60px -10px rgba(54,227,217,0.45)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 24px 60px -30px rgba(0,0,0,0.9)",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(60% 60% at 50% 0%, rgba(54,227,217,0.10) 0%, rgba(10,15,20,0) 70%)",
        "teal-sheen":
          "linear-gradient(120deg, rgba(54,227,217,0.16), rgba(0,135,131,0.04) 40%, transparent 70%)",
        grid: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-22px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        twinkle: {
          "0%,100%": { opacity: "0.3", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        shimmer: "shimmer 2.5s infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        "spin-slow": "spin-slow 26s linear infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
