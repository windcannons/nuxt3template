<template>
  <div
    class="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-50 p-6 text-center dark:bg-gray-900"
  >
    <div class="text-6xl font-bold text-primary">{{ error?.statusCode }}</div>
    <h1 class="text-xl font-semibold">{{ title }}</h1>
    <p class="max-w-md text-sm text-muted">
      {{ error?.message || '页面出现了一点问题，请稍后重试' }}
    </p>
    <div class="flex gap-3">
      <AppButton @click="handleError">返回首页</AppButton>
      <AppButton variant="default" @click="reload">重新加载</AppButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const title = computed(() => (props.error?.statusCode === 404 ? '页面不存在' : '出错了'))

useHead(() => ({
  title: title.value
}))

function handleError() {
  clearError({ redirect: '/' })
}

function reload() {
  clearError({ redirect: '/' })
}
</script>
