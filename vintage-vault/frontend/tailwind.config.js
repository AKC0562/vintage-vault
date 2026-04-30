/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vintage: {
          50: '#fdfbf7', // light cream
          100: '#f8f4e6', // cream
          200: '#ede3c7', // beige
          300: '#dfcfa3', // dark beige
          400: '#cbb174', // light brown
          500: '#ba954e', // brown
          600: '#a37b3d', // dark earthy
          700: '#825e34',
          800: '#6d4e30',
          900: '#5c412b', // deep brown
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}

