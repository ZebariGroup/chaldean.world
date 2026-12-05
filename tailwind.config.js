/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
        syriac: ['"Noto Sans Syriac Eastern"', '"Estrangelo Edessa"', 'serif'],
      },
      colors: {
        // Warm Mesopotamian parchment surfaces
        parchment: {
          50: '#FAF7F2',
          100: '#F3ECE0',
          200: '#E8DEC9',
          300: '#D8C7A8',
        },
        // Deep obsidian ink for crisp light-mode readability
        ink: {
          500: '#5A657A',
          600: '#444F63',
          700: '#2E384D',
          800: '#1F283A',
          900: '#141B2B',
        },
        // Babylonian Ishtar Gate Lapis Blue
        lapis: {
          50: '#EEF4FF',
          100: '#DAE7FF',
          200: '#BBD4FF',
          300: '#8CB6FF',
          400: '#578FFF',
          500: '#2E68E6',
          600: '#1B499B',
          700: '#163B80',
          800: '#16284C',
          900: '#111C33',
          950: '#0A1120',
        },
        // Illuminated Mesopotamian Gold (WCAG AA compliant on white & parchment)
        gold: {
          50: '#FEF9EC',
          100: '#FCF0CE',
          200: '#F8DF9A',
          300: '#F3C85E',
          400: '#EAB330',
          500: '#C98F12',
          600: '#8F5E06',
          700: '#6E4604',
        },
        // Tigris Emerald (Mastery & Success)
        tigris: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          400: '#34D399',
          500: '#10B981',
          600: '#0F7A56',
          700: '#0B5E42',
        },
        // Terracotta Flame (Streaks & Alerts)
        flame: {
          50: '#FFF4ED',
          100: '#FFE5D3',
          400: '#FB923C',
          500: '#E56717',
          600: '#C24E0E',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(20, 27, 43, 0.06), 0 6px 18px -6px rgba(20, 27, 43, 0.08)',
        'card-hover': '0 4px 12px rgba(27, 73, 155, 0.12), 0 12px 28px -8px rgba(27, 73, 155, 0.14)',
        glow: '0 0 24px rgba(234, 179, 48, 0.25)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '1', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.16s ease-out both',
        'pulse-soft': 'pulse-soft 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
