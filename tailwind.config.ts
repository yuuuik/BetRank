import type { Config } from 'tailwindcss'

// Редакционная светлая тема: бумага + чернила + один акцент.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#f7f5f0', 2: '#efece4' },
        surface: '#ffffff',
        ink: { DEFAULT: '#16150f', 2: '#33312a' },
        muted: '#5e5a50',
        subtle: '#8b867a',
        line: { DEFAULT: '#e2ddd2', strong: '#c9c2b3' },
        accent: { DEFAULT: '#a4231b', dark: '#7f1a14', soft: '#f6e7e3' },
        gold: '#a86a12',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900',
      },
      borderRadius: {
        DEFAULT: '4px',
      },
    },
  },
  plugins: [],
}

export default config
