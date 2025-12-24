/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./assets/**/*.{js,jsx,ts,tsx}",
    "./templates/**/*.html.twig",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // TJOBS Dark Theme
        'tj-bg': '#0b0c10',
        'tj-bg-secondary': '#0f1115',
        'tj-card': '#1a1d23',
        'tj-card-hover': '#22252e',
        'tj-input': '#252a33',
        'tj-border': 'rgba(255,255,255,0.05)',
        'tj-border-light': 'rgba(255,255,255,0.1)',
        'tj-accent': '#3b82f6',
        'tj-accent-hover': '#2563eb',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'tj-sm': '12px',
        'tj-md': '20px',
        'tj-lg': '28px',
        'tj-xl': '40px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-right': 'slideRight 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}

