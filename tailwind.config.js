const { fontFamily } = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    colors: {
      red: "#ED1C24",
      blue: "#33B5F1",
      "gray-282828": "#282828",
      "gray-F0F0F0": "#F0F0F0",
      "gray-828282": "#828282",
      white: "#FFFFFF",
      black: "#000000",
      transparent: "transparent",
    },
    fontFamily: {
      poppins: ["Poppins", fontFamily.sans],
      fasthand: ["Fasthand", fontFamily.serif],
    },
    extend: {
      animation: {
        "spin-slow": "spin 20s linear infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
};
