import type { Config } from 'tailwindcss'

// Светлая «справочная» тема: белые блоки на сером, синие ссылки, зелёная кнопка действия.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#f1f2f4', 2: '#e8eaed' },
        surface: '#ffffff',
        ink: { DEFAULT: '#1b1d21', 2: '#363a41' },
        muted: '#5f6570',
        subtle: '#8a909a',
        line: { DEFAULT: '#e1e4e8', strong: '#c6cbd2' },
        accent: { DEFAULT: '#1556c9', dark: '#0f43a0', soft: '#e8effc' },
        cta: { DEFAULT: '#1f8a3e', dark: '#17702f' },
        gold: '#b86e00',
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
