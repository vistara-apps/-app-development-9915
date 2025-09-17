/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 90% 55%)',
        accent: 'hsl(30 90% 55%)',
        surface: 'hsl(230 10% 100%)',
        text: 'hsl(230 20% 15%)',
        bg: 'hsl(230 10% 95%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(230, 20%, 15%, 0.1)',
      }
    },
  },
  plugins: [],
}