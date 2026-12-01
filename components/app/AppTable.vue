<template>
  <el-table
    v-loading="loading"
    :data="data"
    stripe
    border
    class="w-full"
    @selection-change="(rows: any[]) => emit('selection-change', rows)"
  >
    <el-table-column v-if="selectable" type="selection" width="48" />
    <el-table-column
      v-for="column in columns"
      :key="column.prop"
      :prop="column.prop"
      :label="column.label"
      :width="column.width"
      :min-width="column.minWidth"
      :fixed="column.fixed"
      show-overflow-tooltip
    >
      <template #default="scope">
        <slot
          v-if="column.slot"
          :name="column.slot"
          :row="scope.row"
          :index="scope.$index"
        />
        <span v-else>{{ scope.row[column.prop] }}</span>
      </template>
    </el-table-column>
    <template #empty>
      <AppEmpty :description="emptyText" />
    </template>
  </el-table>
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

withDefaults(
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
</script>
