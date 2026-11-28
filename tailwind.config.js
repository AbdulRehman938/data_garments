/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      colors: {
        // Base Identity Colors
        'logo-rose': '#D2969E',
        'logo-black': '#000000',
        // Functional UI Palette
        'bg-silk-glow': '#FFF5F6',
        'action-bordeaux': '#5C061E',
        'pop-orchid': '#B83280',
        'energy-apricot': '#F6AD55',
        'luxury-gold': '#D4AF37',
        'spark-flamingo': '#FF8A9A',
      }
    },
  },
  plugins: [],
};
