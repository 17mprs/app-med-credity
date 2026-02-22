/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
 colors: {
  /* Base */
  base: "#F8FAFC",
  surface: "rgba(255,255,255,0.85)",
  borderSoft: "#E2E8F0",

  /* Brand */
  primary: "#2563EB",
  primaryLight: "#60A5FA",
  accent: "#0EA5E9",

  /* Text */
  textMain: "#0F172A",
  textMuted: "#64748B",

  /* Glass */
  glass: "rgba(255,255,255,0.6)",
  glassStrong: "rgba(255,255,255,0.8)",
  glassBorder: "rgba(255,255,255,0.35)",
},

      backdropBlur: {
        xs: "6px",
        sm: "10px",
        md: "14px",
        lg: "18px",
      },

      boxShadow: {
        glass:
          "0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.4)",

        "glass-hover":
          "0 12px 36px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
      },

      borderRadius: {
        xl2: "18px",
        xl3: "24px",
      },

      fontFamily: {
        primary: ["Inter", "Manrope", "sans-serif"],
      },

      transitionTimingFunction: {
        premium: "cubic-bezier(0.4,0,0.2,1)",
      },
    },
  },

  plugins: [],
};