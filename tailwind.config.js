/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefcf6',
          100: '#d5f8e8',
          500: '#18a777',
          700: '#0f6b4d'
        }
      }
    }
  },
  plugins: []
};
