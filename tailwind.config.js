/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      colors: {
        parchment: {
          50: "#FBF7EC",
          100: "#F5EFE0",
          200: "#EDE4CC",
          300: "#E2D5B0",
          400: "#D4C18D",
        },
        sepia: {
          50: "#F7F1E6",
          100: "#EDE1CB",
          200: "#D9C49A",
          300: "#C2A568",
          400: "#A88445",
          500: "#8B5A2B",
          600: "#724A23",
          700: "#5A3B1C",
          800: "#452D15",
          900: "#2F1F0E",
        },
        postmark: {
          400: "#C94A4A",
          500: "#A62E2E",
          600: "#8B2424",
          700: "#6E1B1B",
        },
        ink: {
          700: "#3D2B1F",
          800: "#2A1E14",
          900: "#1A130C",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        serif: ['"Lora"', "Georgia", "serif"],
        body: ['"Source Serif Pro"', "Georgia", "serif"],
      },
      boxShadow: {
        vintage:
          "0 4px 20px -4px rgba(74, 55, 30, 0.25), 0 1px 3px rgba(74, 55, 30, 0.1)",
        card: "0 2px 10px -2px rgba(74, 55, 30, 0.2), 0 1px 2px rgba(74, 55, 30, 0.1)",
        pressed: "inset 0 2px 4px rgba(74, 55, 30, 0.2)",
      },
      backgroundImage: {
        "paper-texture":
          "radial-gradient(ellipse at 20% 20%, rgba(139, 90, 43, 0.05) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(139, 90, 43, 0.05) 0%, transparent 50%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "progress-fill": "progressFill 1s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        progressFill: {
          "0%": { width: "0%" },
        },
      },
    },
  },
  plugins: [],
};
