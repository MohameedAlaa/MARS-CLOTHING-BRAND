/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Taken from the logo: its outline, its planet and its rim.
        indigo: { DEFAULT: "#2a168f", dark: "#1c0f63", soft: "#5a4f8c" },
        planet: "#b92f12",
        rim: "#ff9c2e",
        // Taken from the sky in the desert photos.
        sky: { DEFAULT: "#d9e0e4", light: "#eef2f4" },
      },
      fontFamily: { sans: ["Archivo Variable", "Arial", "sans-serif"] },
      maxWidth: { page: "88rem" },
      keyframes: { swap: { from: { opacity: 0, transform: "translateX(12px)" } } },
      animation: { swap: "swap 0.22s ease-out" },
    },
  },
  plugins: [],
};
