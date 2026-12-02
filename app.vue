<template>
  <a-config-provider :locale="zhCN" :theme="antdTheme">
    <div class="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <NuxtLoadingIndicator color="#16a34a" :height="2" />
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </div>
  </a-config-provider>
</template>

<script setup lang="ts">
import zhCN from 'ant-design-vue/lib/locale/zh_CN'
import theme from 'ant-design-vue/lib/theme'

const { initTheme, isDark } = useTheme()

initTheme()

useHead(() => ({
  htmlAttrs: {
    class: isDark.value ? 'dark' : undefined
  }
}))

const antdTheme = computed(() => ({
  algorithm: isDark.value ? theme.darkAlgorithm : theme.defaultAlgorithm
}))
</script>
