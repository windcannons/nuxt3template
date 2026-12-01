import type { UsePaginatedListOptions } from './usePaginatedList'

/**
 * 表格页通用逻辑：分页列表 + 多选 + 弹窗表单状态
 */
export function useTable<T extends Record<string, any>>(
  fetcher: (query: Record<string, any>) => Promise<{ list: T[]; total: number }>,
  options: UsePaginatedListOptions = {}
) {
  const table = usePaginatedList<T>(fetcher, options)
  const selection = ref([]) as Ref<T[]>
  const dialogVisible = ref(false)
  const editing = ref<T | null>(null) as Ref<T | null>

  const onSelectionChange = (rows: T[]) => {
    selection.value = rows
  }

  function openCreate() {
    editing.value = null
    dialogVisible.value = true
  }

  function openEdit(row: T) {
    editing.value = { ...row }
    dialogVisible.value = true
  }

  function closeDialog() {
    dialogVisible.value = false
    editing.value = null
  }

  return {
    ...table,
    selection,
    onSelectionChange,
    dialogVisible,
    editing,
    openCreate,
    openEdit,
    closeDialog
  }
}
