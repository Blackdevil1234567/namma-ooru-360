/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        platform: {
          blue: '#1E40AF',
          sky: '#0284C7',
          dark: '#0A192F',
          bg: '#F8FAFC',
        },
        service: {
          emergency: '#DC2626',
          safety: '#EA7B24',
          healthcare: '#0D9488',
          employment: '#7C3AED',
          waste: '#16A34A',
          water: '#0284C7',
          flood: '#D97706',
          civic: '#2563EB',
          business: '#9333EA',
          community: '#4F46E5',
          assistant: '#475569',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Mukta Malar', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
