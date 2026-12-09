/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F5',
        surface: '#FFFFFF',
        stone: '#F3EFE8',
        beige: '#EFE9DF',
        charcoal: '#1C2430',
        navy: {
          DEFAULT: '#1B365D',
          dark: '#132847',
          soft: '#EEF3F9',
          border: '#D5E0EE',
        },
        teal: {
          DEFAULT: '#0F766E',
          dark: '#0D5F59',
          soft: '#EDF7F6',
          border: '#C7E5E1',
        },
        terracotta: {
          DEFAULT: '#C25E28',
          dark: '#A44C1D',
          soft: '#FDF2EC',
          border: '#F3D7C7',
        },
        lavender: {
          DEFAULT: '#6D5CAE',
          dark: '#574796',
          soft: '#F3F1FB',
          border: '#DFDAF5',
        },
        ink: {
          DEFAULT: '#1C2430',
          muted: '#475569',
          subtle: '#64748B',
        },
        accent: {
          DEFAULT: '#1B365D',
          hover: '#132847',
          soft: '#EEF3F9',
          border: '#D5E0EE',
        },
        hairline: '#E6E1D8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(28, 36, 48, 0.04), 0 6px 16px -4px rgba(28, 36, 48, 0.05)',
        elevated: '0 12px 32px -10px rgba(28, 36, 48, 0.14), 0 2px 8px rgba(28, 36, 48, 0.05)',
      },
    },
  },
  plugins: [],
};
