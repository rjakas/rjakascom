/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'deep-blue': '#0A2463',
        'bright-blue': '#2563EB',
        'sky-blue': '#60A5FA',
        'ice-blue': '#DBEAFE',
        'surface-white': '#F8FAFC',
        'pure-white': '#FFFFFF',
        'text-primary': '#0F172A',
        'text-secondary': '#475569',
        'text-muted': '#94A3B8',
        'success-green': '#10B981',
        'chaos-amber': '#F59E0B',
        'chaos-coral': '#F97316',
        'chaos-pink': '#EC4899',
        'terminal-black': '#0C0C0C',
        'terminal-green': '#22C55E',
      },
      fontFamily: {
        satoshi: ['Satoshi', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        jetbrains: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'blink': 'blink 1s step-end infinite',
        'rhythm-wave': 'rhythmWave 2s ease-in-out infinite',
        'float': 'float 8s ease-in-out infinite',
        'particle': 'particle 8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        rhythmWave: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(1.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
