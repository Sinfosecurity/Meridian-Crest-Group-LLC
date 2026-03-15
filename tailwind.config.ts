import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // MCG Core Palette
        navy: {
          950: "#030508",
          900: "#070B18",
          800: "#0A0E22",
          700: "#0D1228",
          600: "#0D1530",
          500: "#142040",
          400: "#1A2850",
        },
        gold: {
          950: "#3A2008",
          900: "#4A2E0E",
          800: "#6B4218",
          700: "#8A5B1E",
          600: "#9A6E2A",
          500: "#B88A35",
          400: "#D4A843",
          300: "#E8C063",
          200: "#F0C96A",
          100: "#F7E0A0",
          50:  "#FBF2D8",
        },
        // Semantic aliases
        "bg-primary":    "#070B18",
        "bg-secondary":  "#0A0E22",
        "bg-card":       "#0D1530",
        "text-primary":  "#F2F4FF",
        "text-muted":    "#7A8EAA",
        "text-subtle":   "#4A5A72",
        "border-gold":   "rgba(212,168,67,0.18)",
        "border-gold-hover": "rgba(212,168,67,0.5)",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        body:    ["var(--font-exo2)", "system-ui", "sans-serif"],
        mono:    ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      borderRadius: {
        "sm": "2px",
        DEFAULT: "4px",
        "md": "6px",
        "lg": "8px",
      },
      backgroundImage: {
        "hero-radial":   "radial-gradient(ellipse 80% 70% at 70% 30%, rgba(212,168,67,0.055) 0%, transparent 60%), linear-gradient(160deg, #050810 0%, #0A1028 55%, #070B18 100%)",
        "gold-gradient": "linear-gradient(135deg, #9A6E2A, #D4A843, #F0C96A)",
        "card-gradient": "linear-gradient(135deg, rgba(13,18,48,0.92), rgba(10,14,34,0.95))",
        "circuit":       "url('/assets/circuit-pattern.svg')",
      },
      animation: {
        "shimmer":       "shimmer 5s linear infinite",
        "float-in":      "floatIn 0.8s ease both",
        "pulse-gold":    "pulseGold 2s ease-in-out infinite",
        "rotate-slow":   "rotateSlow 30s linear infinite",
        "scan-line":     "scanLine 4s ease-in-out infinite",
        "scroll-dot":    "scrollDot 2.5s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "0% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        floatIn: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        pulseGold: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
        rotateSlow: {
          from: { transform: "rotate(0deg)" },
          to:   { transform: "rotate(360deg)" },
        },
        scanLine: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100vw)" },
        },
        scrollDot: {
          "0%, 100%": { opacity: "0", transform: "translateY(0)" },
          "50%": { opacity: "1", transform: "translateY(8px)" },
        },
      },
      boxShadow: {
        "gold-sm":  "0 4px 14px rgba(212,168,67,0.2)",
        "gold-md":  "0 6px 24px rgba(212,168,67,0.35)",
        "gold-lg":  "0 22px 60px rgba(0,0,0,0.4), 0 0 40px rgba(212,168,67,0.07)",
        "card":     "0 8px 32px rgba(0,0,0,0.4)",
        "card-hover":"0 22px 60px rgba(0,0,0,0.5)",
      },
      transitionTimingFunction: {
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
