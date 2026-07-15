/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ffcc00', // Gold/yellow primary accent
          dark: '#e6b800',
          light: '#ffe066',
        },
        secondary: '#03a9f4', // Secondary light blue accent for tabs
        danger: '#ff3b30',
        dark: {
          DEFAULT: '#111111', // Deep black body text and dark panels
          gray: '#333333',    // Secondary text
          light: '#f5f5f5',   // Off-white borders/panels
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 8px 30px rgb(0, 0, 0, 0.08)',
        'premium-hover': '0 20px 40px rgb(0, 0, 0, 0.12)',
      }
    },
  },
  plugins: [],
}
