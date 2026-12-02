import { defineConfig } from 'unocss'
import presetUno from '@unocss/preset-uno'

export default defineConfig({
  // 暗色模式基于 html.dark，与 Ant Design Vue 暗色主题保持一致
  presets: [presetUno({ dark: 'class' })],

  theme: {
    colors: {
      primary: {
        DEFAULT: '#16a34a',
        50: '#f0fdf4',
        100: '#dcfce7',
        200: '#bbf7d0',
        300: '#86efac',
        400: '#4ade80',
        500: '#22c55e',
        600: '#16a34a',
        700: '#15803d',
        800: '#166534',
        900: '#14532d'
      }
    }
  },

  shortcuts: {
    'app-card':
      'bg-white dark:bg-gray-800 rounded-xl border border-solid border-gray-200 dark:border-gray-700 shadow-sm',
    'app-container': 'w-full max-w-6xl mx-auto px-4 sm:px-6',
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',
    'text-muted': 'text-gray-500 dark:text-gray-400',
    'icon-btn':
      'flex-center w-9 h-9 rounded-lg cursor-pointer text-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors'
  }
})
