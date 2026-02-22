/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        opera: {
          bg: "#eef2f8",
          glass: "rgba(255,255,255,0.35)",
          "glass-strong": "rgba(255,255,255,0.55)",
          border: "rgba(255,255,255,0.4)",
          "border-bright": "rgba(255,255,255,0.8)",
          text: "rgba(30,41,59,0.72)",
          "text-soft": "rgba(30,41,59,0.55)",
          white: "rgba(255,255,255,0.95)",
        },
      },

      backdropBlur: {
        opera: "24px",
        "opera-heavy": "32px",
      },

      backdropSaturate: {
        opera: "1.8",
      },

      boxShadow: {
        "opera-emboss":
          "inset 0 2px 0 rgba(255,255,255,0.9), 0 8px 32px rgba(0,0,0,0.06), inset 0 0 40px rgba(255,255,255,0.15)",
        "opera-emboss-hover":
          "inset 0 2px 0 rgba(255,255,255,0.9), 0 24px 64px rgba(0,0,0,0.10), inset 0 0 60px rgba(255,255,255,0.2)",
        "opera-btn":
          "inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(0,0,0,0.02), 0 4px 16px rgba(0,0,0,0.06)",
        "opera-inset":
          "inset 0 2px 4px rgba(0,0,0,0.03), 0 1px 0 rgba(255,255,255,0.8)",
      },

      borderRadius: {
        "2xl": "18px",
        "3xl": "24px",
        "4xl": "28px",
      },

      fontFamily: {
        opera: ["Manrope", "system-ui", "-apple-system", "sans-serif"],
      },

      transitionTimingFunction: {
        opera: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      animation: {
        "fade-up": "opera-fade-up 0.6s cubic-bezier(0.4, 0, 0.2, 1) both",
        "float": "opera-float 6s ease-in-out infinite",
      },

      keyframes: {
        "opera-fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "opera-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
    },
  },

  plugins: [],
};
