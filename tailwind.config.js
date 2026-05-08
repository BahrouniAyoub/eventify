/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ink: '#080A12',
        surface: '#111827',
        card: '#182033',
        brand: '#8B5CF6',
        coral: '#FB7185',
        mint: '#34D399',
        gold: '#FBBF24',
      },
      borderRadius: { '4xl': '32px' },
    },
  },
  plugins: [],
};
