export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        sea: '#0f766e',
        mint: '#d9f99d',
        coral: '#fb7185',
        saffron: '#f59e0b',
        gold: '#D4AF37',
        teal: '#14B8A6',
        success: '#22C55E',
        danger: '#EF4444',
        warning: '#F59E0B'
      },
      boxShadow: {
        soft: '0 16px 40px rgba(23, 32, 51, 0.08)',
        finance: '0 18px 50px rgba(15, 23, 42, 0.10)'
      }
    }
  },
  plugins: []
};
