/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Söhne"', '"Founders Grotesk"', '"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      colors: {
        // Single dark palette — no light variant
        ink: {
          950: '#05050A',
          900: '#08080F',
          800: '#0D0D18',
          700: '#111120',
          600: '#161628',
          500: '#1C1C30',
          400: '#242440',
        },
        // Warm champagne gold — not yellow, not orange
        gilt: {
          DEFAULT: '#C8A96E',
          50:  '#F9F3E8',
          100: '#F0E3C4',
          200: '#E4CC96',
          300: '#D4B474',
          400: '#C8A96E',
          500: '#B8964F',
          600: '#9A7D3A',
          700: '#7A6128',
        },
        // Muted text hierarchy
        stone: {
          50:  '#F2F0EC',
          100: '#D8D4CC',
          200: '#B0A99E',
          300: '#867E73',
          400: '#5C5650',
          500: '#3A3630',
        },
        // Status
        emerald: {
          glow: '#1A4A3A',
          DEFAULT: '#2ECC94',
          muted: '#1B7A58',
        },
        crimson: {
          glow: '#4A1A20',
          DEFAULT: '#E84560',
          muted: '#8A2535',
        },
        amber: {
          glow: '#3A2A0A',
          DEFAULT: '#F0A030',
          muted: '#8A5A10',
        },
        sapphire: {
          glow: '#0A1A3A',
          DEFAULT: '#4A90D9',
          muted: '#1A4A7A',
        },
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
        'gilt-ray': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(200, 169, 110, 0.15) 0%, transparent 60%)',
        'gilt-spot': 'radial-gradient(circle 400px at var(--mx,50%) var(--my,50%), rgba(200, 169, 110, 0.06) 0%, transparent 70%)',
        'grid-fine': "linear-gradient(rgba(200,169,110,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid-fine': '40px 40px',
      },
      boxShadow: {
        'gilt':    '0 0 0 1px rgba(200,169,110,0.2)',
        'gilt-md': '0 0 0 1px rgba(200,169,110,0.3), 0 8px 32px rgba(200,169,110,0.08)',
        'gilt-lg': '0 0 0 1px rgba(200,169,110,0.4), 0 16px 48px rgba(200,169,110,0.12)',
        'card':    '0 0 0 1px rgba(255,255,255,0.04), 0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 0 0 1px rgba(200,169,110,0.15), 0 8px 32px rgba(0,0,0,0.5)',
        'inset-top': 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'shimmer':    'shimmer 2.5s linear infinite',
        'float':      'float 6s ease-in-out infinite',
        'grain':      'grain 8s steps(10) infinite',
        'fade-up':    'fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in':    'fadeIn 0.4s ease forwards',
        'slide-right':'slideRight 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
      },
      keyframes: {
        shimmer:    { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        grain:      { '0%,100%': { transform: 'translate(0,0)' }, '10%': { transform: 'translate(-2%,-3%)' }, '20%': { transform: 'translate(3%,1%)' }, '30%': { transform: 'translate(-1%,4%)' }, '40%': { transform: 'translate(2%,-2%)' }, '50%': { transform: 'translate(-3%,3%)' }},
        fadeUp:     { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:     { from: { opacity: 0 }, to: { opacity: 1 } },
        slideRight: { from: { opacity: 0, transform: 'translateX(-12px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
      },
      borderRadius: {
        'card': '3px',
        'pill': '100px',
      },
      letterSpacing: {
        'widest2': '0.2em',
        'widest3': '0.3em',
      },
    },
  },
  plugins: [],
}
