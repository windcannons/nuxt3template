import type { PageResult } from '~/api/modules/user'
import type { UsePaginatedListOptions } from './usePaginatedList'

/**
 * 表格页通用逻辑：分页列表 + 多选 + 弹窗表单状态
 *
 * @typeParam T  列表项类型
 * @typeParam Q  完整查询参数类型（需包含 page / pageSize）
 */
export function useTable<
  T,
  Q extends { page: number; pageSize: number } = { page: number; pageSize: number }
>(fetcher: (query: Q) => Promise<PageResult<T>>, options: UsePaginatedListOptions<Q> = {}) {
  const table = usePaginatedList<T, Q>(fetcher, options)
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
