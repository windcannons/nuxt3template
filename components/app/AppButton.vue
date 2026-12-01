<template>
  <button
    type="button"
    class="inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60"
    :class="[variantClass, sizeClass, block ? 'w-full' : '']"
    :disabled="disabled || loading"
  >
    <span
      v-if="loading"
      class="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
    />
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'default' | 'danger' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    loading?: boolean
    disabled?: boolean
    block?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    block: false
  }
)

defineEmits<{ (e: 'click', event: MouseEvent): void }>()

const variantClass = computed(
  () =>
    ({
      primary: 'bg-primary text-white hover:bg-primary-700',
      default:
        'bg-white dark:bg-gray-800 border border-solid border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary',
      danger: 'bg-red-500 text-white hover:bg-red-600',
      ghost: 'bg-transparent text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
    })[props.variant]
)

const sizeClass = computed(
  () =>
    ({
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4 text-sm',
      lg: 'h-11 px-6 text-base'
    })[props.size]
)
</script>
