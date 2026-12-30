/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // The night sky, the haze at its edge, and the planet. The planet is used sparingly.
        ink: { DEFAULT: "#120d26", soft: "#676278" },
        mist: { DEFAULT: "#dcdae2", light: "#f3f2f6" },
        planet: "#b03c17",
      },
      fontFamily: { sans: ["Archivo Variable", "Arial", "sans-serif"] },
      maxWidth: { page: "100rem" },
      transitionTimingFunction: { glide: "cubic-bezier(.16,1,.3,1)" },
      keyframes: {
        swap: { from: { clipPath: "inset(0 0 100% 0)", transform: "scale(1.12)" } },
        drop: { from: { opacity: 0, transform: "translateY(-1rem)" } },
      },
      animation: {
        swap: "swap .7s cubic-bezier(.16,1,.3,1)",
        drop: "drop .5s cubic-bezier(.16,1,.3,1)",
      },
    },
  },
  plugins: [],
};
