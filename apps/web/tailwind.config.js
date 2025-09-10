/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Liquid Glass Color System
        primary: {
          50: "#e6f9ff",
          100: "#ccf3ff",
          200: "#99e7ff",
          300: "#66dbff",
          400: "#33cfff",
          500: "#00d4ff", // Electric Blue
          600: "#00a3cc",
          700: "#007299",
          800: "#004166",
          900: "#001033",
        },
        secondary: {
          50: "#f3f0ff",
          100: "#e7e1ff",
          200: "#cfc3ff",
          300: "#b7a5ff",
          400: "#9f87ff",
          500: "#8b5cf6", // Neon Purple
          600: "#6f4ac5",
          700: "#533794",
          800: "#372562",
          900: "#1b1231",
        },
        accent: {
          cyber: "#00ff88", // Cyber Green
          hot: "#ff0080",   // Hot Pink
          solar: "#ff6b00", // Solar Orange
          acid: "#ccff00",  // Acid Yellow
        },
        glass: {
          light: "rgba(255, 255, 255, 0.1)",
          dark: "rgba(0, 0, 0, 0.1)",
          border: "rgba(255, 255, 255, 0.2)",
        },
      },
      backdropBlur: {
        xs: "2px",
        sm: "4px",
        md: "8px",
        lg: "16px",
        xl: "24px",
        "2xl": "40px",
        "3xl": "64px",
      },
      animation: {
        "liquid-float": "liquid-float 6s ease-in-out infinite",
        "neon-pulse": "neon-pulse 2s ease-in-out infinite alternate",
        "glass-shimmer": "glass-shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        "liquid-float": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(5deg)" },
        },
        "neon-pulse": {
          "0%": { boxShadow: "0 0 5px currentColor" },
          "100%": { boxShadow: "0 0 20px currentColor, 0 0 30px currentColor" },
        },
        "glass-shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};