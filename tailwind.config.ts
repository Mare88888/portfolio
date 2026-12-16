import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Design token: custom colors
      colors: {
        dark: {
          bg: '#06060C',
          surface: '#0B0B14',
          elevated: '#10101C',
          border: 'rgba(255,255,255,0.06)',
        },
        accent: {
          DEFAULT: '#22D3EE', // cyan-400
          dim: 'rgba(34,211,238,0.08)',
          glow: 'rgba(34,211,238,0.20)',
          muted: '#0891B2', // cyan-600
        },
        violet: {
          soft: '#818CF8', // indigo-400
          dim: 'rgba(129,140,248,0.08)',
        },
      },

      // Design token: font families (loaded via next/font)
      fontFamily: {
        display: ['var(--font-outfit)', 'sans-serif'],
        sans: ['var(--font-manrope)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },

      // Custom animations
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out 2s infinite',
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'shimmer': 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-24px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.7' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },

      // Extended box shadows for glow effects
      boxShadow: {
        'glow-sm': '0 0 16px rgba(34,211,238,0.12)',
        'glow-md': '0 0 32px rgba(34,211,238,0.15)',
        'glow-lg': '0 0 60px rgba(34,211,238,0.18)',
        'card': '0 1px 0 rgba(255,255,255,0.04) inset, 0 0 0 1px rgba(255,255,255,0.06)',
        'card-hover': '0 1px 0 rgba(255,255,255,0.06) inset, 0 0 0 1px rgba(34,211,238,0.2), 0 8px 40px rgba(34,211,238,0.08)',
      },

      // Backdrop blur
      backdropBlur: {
        xs: '2px',
      },

      // Background size for animated gradients
      backgroundSize: {
        '300%': '300%',
      },
    },
  },
  plugins: [],
}

export default config
