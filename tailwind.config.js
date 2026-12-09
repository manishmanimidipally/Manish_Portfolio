/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#F3EBDD',
        cream: '#FAF4E8',
        card: '#FFF9F0',
        almond: '#EDE3D2',
        linen: '#F6EFE2',
        sagewash: '#E9EDE7',
        taupe: '#EAE1D1',
        sanddark: '#E4D8C5',
        paper: '#F3EBDD',
        surface: '#FFF9F0',
        stone: '#E8DEC9',
        espresso: {
          DEFAULT: '#29251F',
          muted: '#574F44',
          subtle: '#756B5E',
        },
        brown: {
          DEFAULT: '#8B5E3C',
          dark: '#4A3222',
          darker: '#352215',
          deep: '#24160D',
          soft: '#EFE2D0',
          border: '#CBB8A0',
          strong: '#6E5843',
        },
        sage: {
          DEFAULT: '#647568',
          dark: '#4D5D51',
          darker: '#3C4A40',
          soft: '#E3EAE4',
          border: '#B5C5B8',
        },
        ink: {
          DEFAULT: '#29251F',
          muted: '#574F44',
          subtle: '#756B5E',
        },
        accent: {
          DEFAULT: '#8B5E3C',
          hover: '#4A3222',
          soft: '#EFE2D0',
          border: '#CBB8A0',
        },
        hairline: '#D7C9B6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 2px 6px rgba(41, 37, 31, 0.06), 0 8px 20px -6px rgba(41, 37, 31, 0.08)',
        elevated: '0 14px 32px -10px rgba(41, 37, 31, 0.16), 0 4px 10px rgba(41, 37, 31, 0.06)',
      },
    },
  },
  plugins: [],
};
