<template>
  <select
    v-model="currentLocale"
    class="h-9 cursor-pointer rounded-lg border border-solid border-gray-300 bg-white px-2 text-sm text-gray-700 outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
    @change="handleChange"
  >
    <option value="zh">中文</option>
    <option value="en">English</option>
  </select>
</template>

<script setup lang="ts">
const { locale } = useI18n()

const currentLocale = computed({
  get: () => locale.value,
  set: (value: string) => {
    locale.value = value
  }
})

function handleChange() {
  // locale 变化后 vue-i18n 会自动刷新文案，这里保留钩子便于埋点
}
</script>
