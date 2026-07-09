/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#09090B',
        slate: {
          950: '#0D0D10',
          900: '#18181B',
          850: '#1D1D22',
          800: '#232329',
          700: '#2E2E36',
        },
        violet: {
          DEFAULT: '#7C3AED',
          light: '#9F67FF',
          dark: '#5B21B6',
        },
        azure: {
          DEFAULT: '#2563EB',
          light: '#4F8CFF',
        },
        cyanglow: '#22D3EE',
        vital: {
          normal: '#22D3EE',
          alert: '#F5A524',
          emergency: '#F97316',
          critical: '#EF4444',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'aurora': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,58,237,0.35), transparent), radial-gradient(ellipse 60% 40% at 90% 10%, rgba(37,99,235,0.25), transparent)',
        'grad-primary': 'linear-gradient(135deg, #7C3AED 0%, #2563EB 100%)',
        'grad-vital': 'linear-gradient(90deg, #7C3AED, #2563EB, #22D3EE)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(124,58,237,0.5)',
        'glow-cyan': '0 0 30px -6px rgba(34,211,238,0.6)',
      },
      keyframes: {
        pulseLine: {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-200' },
        },
        floatSlow: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        pulseLine: 'pulseLine 2.4s linear infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        fadeUp: 'fadeUp 0.6s ease forwards',
      },
    },
  },
  plugins: [],
}
