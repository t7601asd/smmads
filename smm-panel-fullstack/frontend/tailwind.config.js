/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: 'rgb(18, 20, 26)',
        darkCard: 'rgba(28, 30, 40, 0.65)',
        accentPurple: 'rgb(153, 135, 252)',
        accentBlue: 'rgb(60, 130, 240)',
      },
    },
  },
  plugins: [],
}
