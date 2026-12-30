/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // All taken from the logo: its indigo outline, its red planet and its orange rim.
      colors: {
        ink: { DEFAULT: "#1d1360", soft: "#5c5785", faint: "#dcdbe8" },
        planet: { DEFAULT: "#cf3a12", deep: "#ab2c0a" },
        rim: "#f5a02c",
        haze: "#f0f0f7",
      },
      fontFamily: { sans: ["Archivo Variable", "system-ui", "sans-serif"] },
      fontSize: {
        display: ["clamp(2.25rem, 1.2rem + 3.6vw, 4.25rem)", { lineHeight: "1.02" }],
        title: ["clamp(1.625rem, 1.2rem + 1.5vw, 2.5rem)", { lineHeight: "1.1" }],
      },
      maxWidth: { page: "88rem" },
      keyframes: {
        "slide-in": { from: { transform: "translateX(100%)" } },
        "swap-in": { from: { opacity: 0, transform: "scale(1.03)" } },
      },
      animation: {
        "slide-in": "slide-in 260ms cubic-bezier(0.22, 1, 0.36, 1)",
        "swap-in": "swap-in 300ms cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
