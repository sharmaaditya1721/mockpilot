/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        abyss: '#06091a',
        midnight: '#0b1026',
        nebula: '#120d2b',
      },
      boxShadow: {
        glass: '0 24px 64px -12px rgba(2, 6, 23, 0.58), inset 0 1px 0 0 rgba(255, 255, 255, 0.12)',
        'glass-hover': '0 28px 80px -10px rgba(79, 70, 229, 0.28), inset 0 1px 0 0 rgba(255, 255, 255, 0.18)',
        glow: '0 0 40px rgba(124, 58, 237, 0.35)',
        'glow-cyan': '0 0 36px rgba(56, 189, 248, 0.28)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 52%, #06b6d4 100%)',
        'glass-sheen': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%)',
      },
    },
  },
  plugins: [],
};
