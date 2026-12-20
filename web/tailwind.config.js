/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#051A2E',
          900: '#07223B',
          800: '#0B2E4E',
          700: '#123E66',
          600: '#1B5180',
        },
        emeraldBrand: {
          900: '#063C2B',
          800: '#0A553D',
          700: '#0E6B47',
          600: '#0F6B54',
          500: '#178A6D',
          400: '#2FAF8D',
          100: '#D8F1E7',
          50: '#EFF9F5',
        },
        gold: {
          700: '#A6771E',
          600: '#C4922B',
          500: '#D9A93E',
          400: '#E5BC5B',
          300: '#F1D487',
          100: '#FBF3DC',
        },
        canvas: {
          DEFAULT: '#F5F6F4',
          warm: '#FAF8F5',
          tile: '#F4F7FA',
          border: '#E6EBF0',
        },
      },
      fontFamily: {
        display: ['"Cairo"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans Arabic"', '"Cairo"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        search: '0 14px 36px -8px rgba(7, 34, 59, 0.22), 0 4px 12px -4px rgba(7, 34, 59, 0.1)',
        card: '0 6px 22px -10px rgba(7, 34, 59, 0.14), 0 2px 6px -2px rgba(7, 34, 59, 0.05)',
        tile: '0 2px 10px -4px rgba(7, 34, 59, 0.08)',
        gold: '0 8px 22px -6px rgba(201, 149, 43, 0.45)',
      },
    },
  },
  plugins: [],
};
