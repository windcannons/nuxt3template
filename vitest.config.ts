import { defineConfig } from 'vitest/config'

export default defineConfig({
  define: {
    'import.meta.client': true,
    'import.meta.server': false
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['composables/**/*.ts', 'utils/**/*.ts', 'api/**/*.ts', 'server/utils/**/*.ts'],
      exclude: ['**/*.d.ts']
    }
  }
})
