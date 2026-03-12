/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#effcf6",
          100: "#d8f6e5",
          200: "#b5eccd",
          300: "#82dcad",
          400: "#46c183",
          500: "#20a365",
          600: "#148250",
          700: "#126841",
          800: "#115336",
          900: "#10442e"
        },
        accent: {
          500: "#ff7a18",
          600: "#e36000"
        }
      },
      boxShadow: {
        glow: "0 20px 60px rgba(17, 24, 39, 0.12)",
        glass: "0 10px 35px rgba(15, 23, 42, 0.12)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(32,163,101,0.15), transparent 35%), radial-gradient(circle at top right, rgba(255,122,24,0.18), transparent 30%), linear-gradient(135deg, rgba(255,255,255,0.92), rgba(255,255,255,0.72))",
        "hero-grid-dark":
          "radial-gradient(circle at top left, rgba(32,163,101,0.18), transparent 30%), radial-gradient(circle at top right, rgba(255,122,24,0.12), transparent 25%), linear-gradient(135deg, rgba(15,23,42,0.96), rgba(17,24,39,0.82))"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" }
        }
      },
      animation: {
        shimmer: "shimmer 1.8s linear infinite"
      }
    }
  },
  plugins: []
};
