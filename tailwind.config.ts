import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d6ecff',
          200: '#b3dcff',
          300: '#85c7ff',
          400: '#50a9ff',
          500: '#1a86ff',
          600: '#0067e6',
          700: '#004fb4',
          800: '#003e8c',
          900: '#00306d'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji']
      }
    },
  },
  plugins: [],
}
export default config
