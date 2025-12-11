/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        'finva-primary': {
          DEFAULT: '#26e085',
          light: '#2FFF96',
          dark: '#26e085',
        },
        'finva-secondary': '#9ca3af',
        'finva-info': '#38bdf8',
        'finva-success': '#10b981',
        'finva-warning': '#fbbf24',
        'finva-danger': '#ef4444',
        'finva-text-muted': '#6b7280',
        'brand-green': {
          light: '#2FFF96',
          dark: '#26e085',
        },
        'text-dark': '#1d4e39',
        'eerie-black': '#242424',
        'background-light': '#f7fcf9',
        'border-light': '#e5e7eb',
      },
      fontFamily: {
        'inter': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

