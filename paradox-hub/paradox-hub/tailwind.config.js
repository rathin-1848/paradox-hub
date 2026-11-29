const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: c('bg'), card: c('card'), fg: c('fg'), mute: c('mute'), line: c('line'), link: c('link'),
        primary: '#7C3AED', secondary: '#6366F1', accent: '#22D3EE' },
      fontFamily: { sans: ['"Segoe UI"', 'Inter', 'system-ui', '-apple-system', 'Roboto', 'sans-serif'] },
    },
  },
};
