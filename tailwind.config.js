/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        display: ['"Bricolage Grotesque"', 'Inter', 'sans-serif'],
        arabic: ['"Noto Kufi Arabic"', 'serif'],
      },
      colors: {
        ink: {
          950: '#0B0A0A',
          900: '#141211',
          800: '#1C1917',
          700: '#2A2522',
          600: '#3A322E',
        },
        cream: {
          50: '#FFF8F0',
          100: '#FBEFDD',
          200: '#F5E1C0',
        },
        flame: {
          50: '#FFF3EC',
          100: '#FFE0CC',
          200: '#FFB98C',
          300: '#FF9658',
          400: '#FF7A2E',
          500: '#F75B12',
          600: '#D8430A',
          700: '#A8330B',
          800: '#7A2410',
        },
        saffron: {
          400: '#F6B23A',
          500: '#E89B14',
          600: '#C77E0A',
        },
        chili: {
          500: '#D6322B',
          600: '#B5231C',
        },
      },
      boxShadow: {
        'glow-flame': '0 10px 40px -10px rgba(247, 91, 18, 0.55)',
        'glow-soft': '0 8px 30px -10px rgba(0, 0, 0, 0.35)',
        'inner-soft': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
      },
      backgroundImage: {
        'flame-gradient':
          'linear-gradient(135deg, #FF7A2E 0%, #F75B12 45%, #D6322B 100%)',
        'night-gradient':
          'radial-gradient(ellipse at top, #1C1917 0%, #0B0A0A 60%)',
        'grain':
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '45%': { opacity: 0.85 },
          '50%': { opacity: 0.4 },
          '55%': { opacity: 0.9 },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        marquee: 'marquee 35s linear infinite',
        flicker: 'flicker 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
