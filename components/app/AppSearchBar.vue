<template>
  <div class="app-card mb-4 p-4">
    <div class="flex flex-wrap items-end gap-3">
      <slot />
      <div class="ml-auto flex gap-2">
        <AppButton size="sm" @click="emit('search')">
          <SearchOutlined />
          <span>{{ t('common.search') }}</span>
        </AppButton>
        <AppButton size="sm" variant="default" @click="emit('reset')">
          {{ t('common.reset') }}
        </AppButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SearchOutlined from '@ant-design/icons-vue/es/icons/SearchOutlined'

const emit = defineEmits<{
  (e: 'search'): void
  (e: 'reset'): void
}>()

const { t } = useI18n()
</script>
