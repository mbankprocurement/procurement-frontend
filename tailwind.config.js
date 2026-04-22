/* eslint-disable no-undef */
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  important: true,
  theme: {
    extend: {
      colors: {
        "secondary-white": "#F9FAFB",
        "secondary-blue": "#015EEA",
        "secondary-gray": "#98A2B3",
        "primary-gray": "#667085",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Set Inter as default
      },
      spacing: {
        nav: "var(--nav-height)",
      },
    },
  },
  corePlugins: {
    preflight: false,
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/container-queries"),
  ],
};
