/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8EE",
        ink: "#211A16",
        tomato: "#E64B3C",
        sage: "#7E9D78"
      },
      boxShadow: {
        soft: "0 18px 55px rgba(49, 33, 22, 0.12)"
      }
    }
  },
  plugins: []
};

module.exports = config;
