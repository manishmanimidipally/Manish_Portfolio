/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#E8DCCB',
        surface: '#F1E8DC',
        card: '#FAF7F2',
        stone: '#DFD1BE',
        ink: {
          DEFAULT: '#29231F',
          muted: '#524942',
          subtle: '#685E55',
        },
        accent: {
          DEFAULT: '#8B5E3C',
          hover: '#6E472B',
          soft: '#EFE3D2',
          border: '#CBB8A0',
        },
        hairline: '#D5C5B1',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(41, 37, 31, 0.05), 0 4px 12px -2px rgba(41, 37, 31, 0.05)',
        elevated: '0 10px 30px -10px rgba(41, 37, 31, 0.14), 0 2px 8px rgba(41, 37, 31, 0.05)',
      },
    },
  },
  plugins: [],
};
