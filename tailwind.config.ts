import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#ffffff',
        'bg-soft': '#f5f9fc',
        'bg-tint': '#eef7fc',
        ink: { DEFAULT: '#14233a', 2: '#475569', 3: '#8190a3' },
        line: '#e6edf3',
        brand: { DEFAULT: '#1e9cd7', deep: '#0e73ac', soft: '#eaf6fc' },
        gold: { DEFAULT: '#f5c518', soft: '#fdf3cf' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'Tahoma', 'sans-serif'],
      },
      maxWidth: { content: '1240px' },
      screens: { xs: '480px' },
    },
  },
  plugins: [],
};

export default config;
