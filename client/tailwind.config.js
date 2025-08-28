/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // enable class-based dark mode
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
  colors: {
    primary: '#6756FF', // adjust to exact purple from screenshot
    bg: '#F7F7FB',
    sidebar: '#F4F3FF',
    card: '#FFFFFF',
    muted: '#8D8D99',
    success: '#27C281',
    warning: '#F7C948',
    info: '#4FB3F6',
    purple: '#843aecff'
  },
  boxShadow: {
    soft: '0 6px 18px rgba(0,0,0,0.06)' // more subtle & smooth
  },
  borderRadius: {
    xl2: '1.25rem'
  }
}
  },
  plugins: [],
}
