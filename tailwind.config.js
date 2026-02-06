/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern High-Contrast Palette
        primary: {
          DEFAULT: '#ff3f6c',
          light: '#ff527a',
          dark: '#e6395f',
        },
        secondary: {
          DEFAULT: '#03a685',
          light: '#04c299',
          dark: '#038f75',
        },
        dark: {
          DEFAULT: '#282c3f',
          light: '#3e4152',
          lighter: '#535766',
        },
        light: {
          DEFAULT: '#ffffff',
          gray: '#f5f5f6',
          border: '#e9e9ed',
          hover: '#f4f4f5',
        },
        text: {
          primary: '#282c3f',
          secondary: '#535766',
          light: '#94969f',
        },

        // Legacy compatibility
        charcoal: '#282c3f',
        burgundy: {
          DEFAULT: '#ff3f6c',
          dark: '#e6395f',
        },
        ivory: '#f5f5f6',
        gold: '#ffa41c',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'card': '4px',
        'button': '4px',
        'image': '2px',
        'xl': '8px',
        '2xl': '12px',
        '3xl': '16px',
      },
      boxShadow: {
        'xs': '0 1px 2px rgba(40, 44, 63, 0.04)',
        'soft': '0 2px 6px rgba(40, 44, 63, 0.06)',
        'soft-md': '0 4px 12px rgba(40, 44, 63, 0.08)',
        'soft-lg': '0 6px 16px rgba(40, 44, 63, 0.1)',
        'soft-xl': '0 8px 24px rgba(40, 44, 63, 0.12)',
        'soft-2xl': '0 12px 32px rgba(40, 44, 63, 0.15)',
        'inner': 'inset 0 2px 4px rgba(40, 44, 63, 0.04)',
        'card': '0 2px 4px rgba(40, 44, 63, 0.06)',
        'hover': '0 4px 12px rgba(40, 44, 63, 0.12)',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
