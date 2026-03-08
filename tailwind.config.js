/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        myst: {
          dark: '#0f1117',
          card: '#1a1f2e',
          border: '#2a3045',
          gold: '#f5c842',
          accent: '#7c6af7',
        },
      },
    },
  },
  plugins: [],
}
