/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        medical: {
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#bae0fd",
          300: "#7cc4fa",
          400: "#38a3f5",
          500: "#0f76d6",
          600: "#0b57a8",
          700: "#0a4282",
          800: "#0a3366",
          900: "#082247",
        },
        cyanmed: {
          50: "#eefbfd",
          100: "#d4f5fa",
          200: "#adeaf4",
          300: "#72d9ec",
          400: "#32c2de",
          500: "#00a6c7",
          600: "#0086a8",
          700: "#066c88",
        },
        cure: {
          50: "#ecfdf5",
          500: "#10b981",
          600: "#059669",
        },
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "'Inter'", "system-ui", "sans-serif"],
        serif: ["'Lora'", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(8, 34, 71, 0.08)",
        card: "0 10px 30px -6px rgba(0, 134, 168, 0.14)",
        glow: "0 12px 32px -8px rgba(11, 87, 168, 0.35)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
