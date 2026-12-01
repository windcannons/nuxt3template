<template>
  <div class="flex-center gap-2 py-8 text-sm text-muted">
    <span class="h-4 w-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    <span>{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    text?: string
  }>(),
  {
    text: '加载中...'
  }
)
</script>
