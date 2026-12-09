/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Cormorant Garamond", "Cormorant", "Georgia", "Times New Roman", "serif"]
      },
      colors: {
        toro: {
          black: "#070707",
          panel: "#101010",
          gold: "#B77A32",
          goldLight: "#D7A35D",
          champagne: "#C9A26B",
          ivory: "#F3ECE0",
          ink: "#0C0B09"
        }
      },
      boxShadow: {
        gold: "0 24px 80px rgba(183, 122, 50, 0.18)"
      }
    }
  },
  plugins: []
};
