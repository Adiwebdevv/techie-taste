/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        accent: ["'Cormorant Garamond'", "serif"],
      },
      colors: {
        saffron: {
          50: "#fff8f0",
          100: "#ffefd6",
          200: "#ffd9a0",
          300: "#ffbe5c",
          400: "#ff9d1a",
          500: "#f07d00",
          600: "#c96000",
          700: "#a04800",
          800: "#7a3600",
          900: "#5c2800",
        },
        ember: {
          50: "#fff1f0",
          100: "#ffe0db",
          200: "#ffbdb5",
          300: "#ff8878",
          400: "#ff4a33",
          500: "#e82a10",
          600: "#c01e08",
          700: "#9a1c09",
          800: "#7a1b0d",
          900: "#5c1a11",
        },
        cream: {
          50: "#fefdf8",
          100: "#fdf9ec",
          200: "#faf1cc",
          300: "#f5e29d",
          400: "#eccc62",
          500: "#ddb42c",
          600: "#b8901e",
        },
        charcoal: {
          800: "#1a1410",
          900: "#100c08",
          950: "#0a0705",
        },
      },
      backgroundImage: {
        "warm-gradient":
          "linear-gradient(135deg, #0a0705 0%, #1a0f05 40%, #2a1505 100%)",
        "gold-shimmer":
          "linear-gradient(90deg, transparent, rgba(221,180,44,0.15), transparent)",
      },
      animation: {
        shimmer: "shimmer 3s infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(240,125,0,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(240,125,0,0.6)" },
        },
      },
    },
  },
  plugins: [],
};
