<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
    <NuxtLoadingIndicator color="#16a34a" :height="2" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const { initTheme, isDark } = useTheme()

initTheme()

useHead(() => ({
  htmlAttrs: {
    class: isDark.value ? 'dark' : undefined
  }
}))
</script>
