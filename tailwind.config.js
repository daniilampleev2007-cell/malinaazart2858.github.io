
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        raspberry: {
          50: '#fff1f3',
          100: '#ffe0e7',
          200: '#ffc2cf',
          300: '#ff9bad',
          400: '#ff6b85',
          500: '#f43f5e', /* основной красноватый */
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337'
        },
        softbg: '#0f0f12', /* темно-серый фон */
        card: '#17171c',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(244,63,94,0.25)',
        card: '0 6px 24px rgba(0,0,0,0.25)'
      },
      borderRadius: {
        '2xl': '1.25rem'
      }
    },
  },
  plugins: [],
}
