import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F172A',
        accent: '#3B82F6',
        positive: '#10B981',
        alert: '#F43F5E',
        light: '#F8FAFC',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(59, 130, 246, 0.35), 0 12px 40px rgba(15, 23, 42, 0.45)',
      },
      backdropBlur: {
        glass: '18px',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-40%)' },
          '100%': { transform: 'translateX(140%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.4s infinite linear',
      },
    },
  },
  plugins: [],
} satisfies Config

