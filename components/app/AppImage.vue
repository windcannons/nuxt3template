<template>
  <img
    :src="current"
    :alt="alt"
    :loading="lazy ? 'lazy' : 'eager'"
    :style="{ width: size, height: size }"
    class="object-cover"
    :class="rounded ? 'rounded-full' : ''"
    @error="handleError"
  />
</template>

<script setup lang="ts">
const DEFAULT_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#e5e7eb"/><circle cx="32" cy="24" r="12" fill="#9ca3af"/><path d="M12 60c0-11 9-20 20-20s20 9 20 20" fill="#9ca3af"/></svg>'
)}`

const props = withDefaults(
  defineProps<{
    src?: string
    alt?: string
    fallback?: string
    lazy?: boolean
    rounded?: boolean
    size?: string
  }>(),
  {
    alt: '',
    lazy: true,
    rounded: true,
    size: '40px'
  }
)

const failed = ref(false)
const current = computed(() =>
  failed.value || !props.src ? props.fallback || DEFAULT_AVATAR : props.src
)

watch(
  () => props.src,
  () => {
    failed.value = false
  }
)

function handleError() {
  failed.value = true
}
</script>
