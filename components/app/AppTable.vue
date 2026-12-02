<template>
  <a-table
    :data-source="data"
    :columns="tableColumns"
    :loading="loading"
    :row-selection="selectable ? rowSelection : undefined"
    :pagination="false"
    :scroll="{ x: 'max-content' }"
    size="middle"
    bordered
    class="w-full"
  >
    <template #bodyCell="{ column, record, index }">
      <slot
        v-if="column.slot"
        :name="column.slot"
        :row="record"
        :index="index"
      />
      <span v-else>{{ record[column.key as string] }}</span>
    </template>
    <template #emptyText>
      <AppEmpty :description="emptyText" />
    </template>
  </a-table>
</template>

<script setup lang="ts">
export interface AppTableColumn {
  prop: string
  label: string
  width?: string | number
  minWidth?: string | number
  fixed?: boolean | 'left' | 'right'
  slot?: string
}

const props = withDefaults(
  defineProps<{
    data: any[]
    columns: AppTableColumn[]
    loading?: boolean
    selectable?: boolean
    emptyText?: string
  }>(),
  {
    loading: false,
    selectable: false,
    emptyText: '暂无数据'
  }
)

const emit = defineEmits<{ (e: 'selection-change', rows: any[]): void }>()

const tableColumns = computed(() =>
  props.columns.map((column) => ({
    key: column.prop,
    dataIndex: column.prop,
    title: column.label,
    width: column.width,
    fixed: column.fixed,
    ellipsis: true,
    slot: column.slot
  }))
)

const rowSelection = {
  onChange: (_selectedRowKeys: any[], selectedRows: any[]) => {
    emit('selection-change', selectedRows)
  }
}
</script>
