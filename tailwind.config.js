/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Spotify Mix"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Times New Roman"', 'Times', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        alabaster: '#FAF7F2',
        ivory: '#F4EDE0',
        sand: '#E8DCC4',
        silk: '#FFFDF9',
        champagne: '#E8DCC4',
        espresso: '#1C1915',
        taupe: '#6E6559',
        antique: '#FF6B5B',
        coral: '#FF6B5B',
        coralDeep: '#E45546',
        goldLight: '#FF8678',
        goldDeep: '#FF6B5B',
        goldBorder: '#DFD0B4',
      },
      boxShadow: {
        warm: '0 10px 30px -10px rgba(28, 25, 21, 0.08), 0 2px 8px -2px rgba(255, 107, 91, 0.08)',
        warmLg: '0 20px 45px -15px rgba(28, 25, 21, 0.12), 0 6px 18px -6px rgba(255, 107, 91, 0.12)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
