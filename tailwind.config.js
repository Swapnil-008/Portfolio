/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F6F5F2",
        ink: "#14171A",
        "ink-soft": "#4B5056",
        surface: "#FFFFFF",
        line: "#E1DFD8",

        "surface-dark": "#0E1013",
        "surface-dark-raised": "#15181C",
        "text-dark": "#E9E8E4",
        "text-dark-soft": "#9BA0A6",
        "line-dark": "#23262B",

        accent: "#5B5FEF",
        "accent-soft": "#EEEEFD",
        signal: "#2FBE83",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at 50% 30%, rgba(91,95,239,0.16), transparent 60%)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,23,26,0.04), 0 8px 24px -8px rgba(20,23,26,0.08)",
        "card-dark": "0 1px 2px rgba(0,0,0,0.2), 0 8px 24px -8px rgba(0,0,0,0.5)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
        "fade-up": {
          from: { opacity: 0, transform: "translateY(12px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
