/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FCFBF8',
          100: '#FAF7F1',
          200: '#F5F1E8',
          300: '#ECE5D8',
          400: '#DED4C3',
          500: '#C8BBAA',
        },
        bronze: {
          400: '#A58B70',
          500: '#8B735B',
          600: '#6F5A45',
          700: '#554434',
        },
        charcoal: {
          900: '#231F1B',
          700: '#4A433B',
          500: '#756C61',
          400: '#968D81',
        },
      },
      fontFamily: {
        condensed: ['"Barlow Condensed"', 'sans-serif'],
        handwriting: ['Caveat', 'cursive'],
        space: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Geist', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: {
        architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
