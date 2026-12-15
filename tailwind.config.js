/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        papel: '#FBF8F3',
        arena: '#F1EBE1',
        tinta: '#1F1D1B',
        piedra: '#5F5953',
        rojo: { DEFAULT: '#C8102E', oscuro: '#A30D25', suave: '#FBE9EB' },
        azul: '#6F8FBF',
      },
      fontFamily: {
        serif: ['"Noto Serif JP"', 'Georgia', 'serif'],
        sans: ['"Noto Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { texto: '68ch' },
    },
  },
  plugins: [],
}
