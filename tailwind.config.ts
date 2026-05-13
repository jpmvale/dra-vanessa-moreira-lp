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
        bg: '#FAFAF7',
        cream: '#F2EDE3',
        olive: '#5B6B4A',
        'olive-light': '#7A8F65',
        gold: '#C4986A',
        'gold-light': '#D4AE87',
        dark: '#2A2520',
        muted: '#8C8278',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        display: ['Josefin Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
