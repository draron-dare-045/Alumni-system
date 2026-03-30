/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // UoN Green (primary)
        uon: {
          50:  '#f0f7f0',
          100: '#dceddc',
          200: '#b8dbb9',
          300: '#87c189',
          400: '#55a358',
          500: '#2e8b30',
          600: '#1e6e22',
          700: '#1a5c1e',
          800: '#174a1a',
          900: '#133d16',
          950: '#0a2310',
        },
        // UoN Crimson (secondary)
        crimson: {
          50:  '#fff0f0',
          100: '#ffdddd',
          200: '#ffc0c0',
          300: '#ff9494',
          400: '#ff5757',
          500: '#ff2323',
          600: '#e60000',
          700: '#c20000',
          800: '#a10000',
          900: '#850808',
          950: '#4a0000',
        },
        // Deep slate for backgrounds
        ink: {
          50:  '#f5f5f5',
          100: '#ebebeb',
          200: '#d4d4d4',
          300: '#ababab',
          400: '#737373',
          500: '#4a4a4a',
          600: '#333333',
          700: '#222222',
          800: '#181818',
          900: '#101010',
          950: '#080808',
        },
        // Cream/parchment for accents
        parchment: {
          50:  '#fdfcf8',
          100: '#faf7ee',
          200: '#f3ecda',
          300: '#e8dcc0',
          400: '#d9c89a',
          500: '#c9b478',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'fade-up':    'fadeUp 0.5s ease forwards',
        'fade-in':    'fadeIn 0.4s ease forwards',
        'shimmer':    'shimmer 2.5s linear infinite',
        'pulse-green':'pulseGreen 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:   { '0%': { opacity:'0', transform:'translateY(20px)' }, '100%': { opacity:'1', transform:'translateY(0)' } },
        fadeIn:   { '0%': { opacity:'0' }, '100%': { opacity:'1' } },
        shimmer:  { '0%': { backgroundPosition:'-200% center' }, '100%': { backgroundPosition:'200% center' } },
        pulseGreen: { '0%,100%': { boxShadow:'0 0 0 0 rgba(30,110,34,0.4)' }, '50%': { boxShadow:'0 0 0 10px rgba(30,110,34,0)' } },
      },
    },
  },
  plugins: [],
}
