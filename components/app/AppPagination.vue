<template>
  <ClientOnly>
    <div class="flex justify-end pt-4">
      <a-pagination
        v-model:current="currentPage"
        v-model:page-size="currentSize"
        :total="total"
        :page-size-options="pageSizeOptions"
        :show-total="(total: number) => `共 ${total} 条`"
        show-size-changer
        show-quick-jumper
        @show-size-change="handleSizeChange"
        @change="(value: number) => emit('change', value)"
      />
    </div>
  </ClientOnly>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    total: number
    page: number
    pageSize: number
    pageSizes?: number[]
  }>(),
  {
    pageSizes: () => [10, 20, 50]
  }
)

const emit = defineEmits<{
  (e: 'update:page', value: number): void
  (e: 'update:pageSize', value: number): void
  (e: 'change', value: number): void
}>()

const pageSizeOptions = computed(() => props.pageSizes.map((size) => String(size)))

const currentPage = computed({
  get: () => props.page,
  set: (value: number) => emit('update:page', value)
})

const currentSize = computed({
  get: () => props.pageSize,
  set: (value: number) => emit('update:pageSize', value)
})

function handleSizeChange(_current: number, size: number) {
  currentSize.value = size
  currentPage.value = 1
}
</script>
