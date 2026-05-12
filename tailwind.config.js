/** @type {import('tailwindcss').Config} */
export default {
  // Dark mode'ni klass orqali boshqarish yoqildi
  darkMode: 'class', 
  
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  theme: {
    extend: {
      colors: {
        // Makro'ning rasmiy yashil rangi
        makroGreen: '#00a651',
        // Dark mode uchun maxsus ranglar (ixtiyoriy)
        darkBg: '#0a0a0a',
        darkCard: '#1a1a1a',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
