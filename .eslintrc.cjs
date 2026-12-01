/* eslint-env node */
module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es2022: true
  },
  parser: 'vue-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  extends: ['eslint:recommended', 'plugin:vue/vue3-essential'],
  plugins: ['@typescript-eslint'],
  rules: {
    // Nuxt 自动导入大量 API（ref/computed/useXxx/Nitro 工具），由 TS 负责未定义检查
    'no-undef': 'off',
    'vue/multi-word-component-names': 'off',
    'vue/no-v-html': 'off',
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': [
      'warn',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
    ]
  },
  ignorePatterns: ['node_modules', '.nuxt', '.output', 'dist', 'coverage', '.data', '.nitro']
}
