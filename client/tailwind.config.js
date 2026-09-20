/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          navy: '#0b2545',
          navyLight: '#133b5c',
          navyDark: '#07182c',
          emerald: '#0d5c3a',
          emeraldLight: '#15803d',
          emeraldDark: '#083c25',
          saffron: '#d97706',
          saffronLight: '#f59e0b',
          saffronDark: '#b45309',
          gold: '#eab308',
          ash: '#f1f5f9',
          cream: '#fdfbf7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gov': '0 4px 20px -2px rgba(11, 37, 69, 0.08)',
        'gov-lg': '0 10px 30px -4px rgba(11, 37, 69, 0.12)',
      },
    },
  },
  plugins: [],
}
