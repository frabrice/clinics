/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#EEF4F0',
          100: '#D5E6DA',
          200: '#AACCB7',
          300: '#77AB90',
          400: '#4B8A6C',
          500: '#2E6B4F',
          600: '#1E5038',
          700: '#123727',
          800: '#0B2419',
          900: '#06130D',
          950: '#030908',
        },
        gold: {
          50:  '#FDF9EE',
          100: '#FAF0CF',
          200: '#F4DC9A',
          300: '#ECC460',
          400: '#E3AC3A',
          500: '#D4941F',
          600: '#B27618',
          700: '#8D5B13',
          800: '#68420E',
          900: '#4A2F09',
        },
        cream: {
          DEFAULT: '#F9F5EE',
          50:  '#FDFBF7',
          100: '#F9F5EE',
          200: '#F2EAD9',
          300: '#E8DBC3',
          400: '#DCCBA9',
        },
        earth: {
          300: '#D4846A',
          400: '#C4632A',
          500: '#A84F1E',
          600: '#8B3E16',
        },
      },
      fontFamily: {
        display:  ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif:    ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:     ['"Inter"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem',  { lineHeight: '1.05' }],
        '8xl': ['6rem',    { lineHeight: '1.0'  }],
        '9xl': ['7.5rem',  { lineHeight: '0.95' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '28': '7rem',
      },
      animation: {
        'fade-up':    'fadeUp 0.7s ease-out both',
        'fade-in':    'fadeIn 0.6s ease-out both',
        'slide-right':'slideRight 0.6s ease-out both',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'marquee':    'marquee 28s linear infinite',
        'heartbeat':  'heartbeat 2.2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:     { '0%': { opacity:0, transform:'translateY(24px)' }, '100%': { opacity:1, transform:'translateY(0)' }},
        fadeIn:     { '0%': { opacity:0 }, '100%': { opacity:1 }},
        slideRight: { '0%': { opacity:0, transform:'translateX(-24px)' }, '100%': { opacity:1, transform:'translateX(0)' }},
        marquee:    { '0%': { transform:'translateX(0)' }, '100%': { transform:'translateX(-50%)' }},
        heartbeat:  { '0%,100%': { transform:'scale(1)' }, '14%': { transform:'scale(1.06)' }, '28%': { transform:'scale(1)' }, '42%': { transform:'scale(1.06)' }, '70%': { transform:'scale(1)' }},
      },
      boxShadow: {
        'gold':   '0 4px 24px rgba(212,148,31,0.18)',
        'card':   '0 2px 16px rgba(6,19,13,0.07)',
        'card-lg':'0 8px 40px rgba(6,19,13,0.12)',
        'dark':   '0 4px 32px rgba(0,0,0,0.25)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
