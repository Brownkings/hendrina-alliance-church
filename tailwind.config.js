/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alliance: {
          50: '#eff5ff',
          100: '#dbe8fe',
          200: '#bfd7fe',
          300: '#93bbfd',
          400: '#6094fa',
          500: '#2563eb',
          600: '#15438b',
          700: '#10346e',
          800: '#0c2652',
          900: '#091b3b',
          950: '#051026',
          blue: '#15438b',
          dark: '#091b3b',
          light: '#eff5ff',
        },
        crimson: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          600: '#991b1b',
          700: '#7f1d1d',
          800: '#681717',
        },
        cream: {
          50: '#faf9f6',
          100: '#f3f1ec',
          200: '#e8e4dc',
        },
        church: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#0c2652',
          900: '#091b3b',
          950: '#051026',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(9, 27, 59, 0.06), 0 2px 8px -2px rgba(9, 27, 59, 0.04)',
        card: '0 10px 30px -8px rgba(9, 27, 59, 0.10)',
      },
    },
  },
  plugins: [],
};
