import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        ember: '#C2410C',
        fog: '#F8FAFC',
        skyline: '#0EA5E9'
      },
      boxShadow: {
        frame: '0 20px 50px rgba(15,23,42,0.12)'
      }
    }
  },
  plugins: []
} satisfies Config
