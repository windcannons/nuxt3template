<template>
  <div class="flex flex-col items-center justify-center gap-3 py-10 text-center">
    <div class="flex-center h-14 w-14 rounded-full bg-gray-100 dark:bg-gray-700">
      <span class="text-2xl">🗂</span>
    </div>
    <p class="text-sm text-muted">{{ description }}</p>
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    description?: string
  }>(),
  {
    description: '暂无数据'
  }
)
</script>
