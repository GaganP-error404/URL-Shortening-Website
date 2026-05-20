/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#17202A',
        steel: '#465A69',
        mint: '#00A878',
        coral: '#F26457',
        skyglass: '#E8F4F8'
      },
      boxShadow: {
        soft: '0 18px 45px rgba(23, 32, 42, 0.10)'
      }
    }
  },
  plugins: []
};
