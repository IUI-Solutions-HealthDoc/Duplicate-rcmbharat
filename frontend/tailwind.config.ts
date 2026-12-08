import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F4F8FD",          // Soft icy blue background
        "bg-soft": "#E5F0FA",     // Soft blue container fill
        paper: "#FFFFFF",
        ink: "#0F172A",          // Slate dark ink
        "ink-soft": "#475569",     // Muted slate ink
        "teal-deep": "#0A2540",    // Rich Royal Deep Navy (#0A2540)
        "teal-mid": "#0080DF",     // RCM Bharat Logo Vibrant Blue (#0080DF)
        gold: "#DC2626",         // Logo Crimson Red Accent (#DC2626)
        "gold-soft": "#38BDF8",    // Sky blue accent
        line: "#CBD5E1",         // Soft border slate line
        "line-soft": "#E2E8F0",
      },
      fontFamily: {
        display: ["var(--font-spectral)", "serif"],
        sans: ["var(--font-plex-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 20px 50px -25px rgba(10,37,64,0.25)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(0.22,0.68,0.35,1) both",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.22,0.68,0.35,1)",
      },
    },
  },
  plugins: [],
};

export default config;
