import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ubuntu: {
          // Elegant Teal Primary (formal, modern)
          orange: '#14b8a6', // Teal-500 - elegant primary
          'orange-dark': '#0d9488', // Teal-600 - darker variant
          'orange-light': '#5eead4', // Teal-300 - lighter variant
          // Warm Amber Secondary (sophisticated accent)
          purple: '#f59e0b', // Amber-500 - warm gold accent
          'purple-dark': '#d97706', // Amber-600 - darker gold
          'purple-light': '#fbbf24', // Amber-400 - lighter gold
          // Deep Charcoal Backgrounds (formal, elegant)
          aubergine: '#0f1419', // Deep charcoal
          'dark-aubergine': '#0a0d12', // Darker charcoal
          charcoal: '#1a1f2e', // Slate-800 - card backgrounds
          'warm-grey': '#94a3b8', // Slate-400 - secondary text
          'cool-grey': '#475569', // Slate-600 - borders
          silk: '#f8fafc', // Slate-50 - primary text
          'terminal-bg': '#0f1419', // Deep charcoal
          'terminal-green': '#10b981', // Emerald-500 - terminal text
        },
        primary: {
          DEFAULT: '#14b8a6', // Elegant Teal
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        secondary: {
          DEFAULT: '#f59e0b', // Warm Amber/Gold
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Ubuntu', 'system-ui', 'sans-serif'],
        mono: ['Ubuntu Mono', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'ubuntu-gradient': 'linear-gradient(135deg, #0f1419 0%, #0a0d12 100%)',
        'terminal-gradient': 'linear-gradient(180deg, #0f1419 0%, #0a0d12 100%)',
      },
    },
  },
  plugins: [],
}
export default config

