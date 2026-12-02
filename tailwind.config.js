/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#f4f6f0',
          100: '#e5ebd9',
          500: '#556b2f',
          800: '#1b2d1c',
          900: '#0d180e',
        },
        gold: {
          300: '#eed188',
          400: '#dfb755',
          500: '#c59b27',
        }
      }
    },
  },
  plugins: [],
}
