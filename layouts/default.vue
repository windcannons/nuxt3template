<template>
  <div class="flex min-h-screen flex-col">
    <Header />
    <main class="flex-1 py-6">
      <slot />
    </main>
    <footer
      class="border-t border-solid border-gray-200 py-6 text-center text-sm text-muted dark:border-gray-700"
    >
      © {{ year }} {{ appName }} · Powered by Nuxt 3
    </footer>
  </div>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
const {
  public: { appName }
} = useRuntimeConfig()
</script>
