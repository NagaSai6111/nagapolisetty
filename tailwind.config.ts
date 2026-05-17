import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        md: "2rem",
        xl: "3rem"
      }
    },
    extend: {
      colors: {
        ink: "#050505",
        carbon: "#0d0c0a",
        graphite: "#161412",
        champagne: "#efe1c7",
        aureate: "#d8b45d",
        bronze: "#8d6b38",
        smoke: "#bdb3a4"
      },
      boxShadow: {
        glow: "0 0 80px rgba(216, 180, 93, 0.2)",
        glass: "0 20px 80px rgba(0, 0, 0, 0.45)"
      },
      backgroundImage: {
        "radial-lux": "radial-gradient(circle at 50% 0%, rgba(216,180,93,0.22), rgba(5,5,5,0) 38%)",
        "grid-lux": "linear-gradient(rgba(239,225,199,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(239,225,199,0.04) 1px, transparent 1px)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -16px, 0)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 2.6s ease-in-out infinite",
        orbit: "orbit 24s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
