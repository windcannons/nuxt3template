import type { PageResult } from '~/api/modules/user'

export interface UsePaginatedListOptions<Q extends { page: number; pageSize: number }> {
  pageSize?: number
  immediate?: boolean
  /** 额外查询参数（分页参数 page / pageSize 由内部自动拼接） */
  params?: () => Partial<Omit<Q, 'page' | 'pageSize'>>
}

/**
 * 分页列表通用逻辑：分页、加载更多、刷新、搜索
 *
 * @typeParam T  列表项类型
 * @typeParam Q  完整查询参数类型（需包含 page / pageSize）
 */
export function usePaginatedList<
  T,
  Q extends { page: number; pageSize: number } = { page: number; pageSize: number }
>(fetcher: (query: Q) => Promise<PageResult<T>>, options: UsePaginatedListOptions<Q> = {}) {
  const page = ref(1)
  const pageSize = ref(options.pageSize ?? 10)
  const list = ref([]) as Ref<T[]>
  const total = ref(0)
  const loading = ref(false)
  const error = shallowRef<Error | null>(null)
  const hasMore = computed(() => list.value.length < total.value)

  async function load(reset = false) {
    if (reset) page.value = 1
    loading.value = true
    error.value = null
    try {
      const query = {
        ...(options.params?.() ?? {}),
        page: page.value,
        pageSize: pageSize.value
      } as unknown as Q
      const result = await fetcher(query)
      list.value = reset ? result.list : [...list.value, ...result.list]
      total.value = result.total
    } catch (err) {
      error.value = err instanceof Error ? err : new Error(String(err))
    } finally {
      loading.value = false
    }
  }

  async function loadMore() {
    if (loading.value || !hasMore.value) return
    page.value += 1
    await load()
  }

  function refresh() {
    return load(true)
  }

  async function onPageChange(value: number) {
    page.value = value
    await load()
  }

  async function onSizeChange(value: number) {
    pageSize.value = value
    page.value = 1
    await load(true)
  }

  if (options.immediate) {
    onMounted(() => {
      load(true)
    })
  }

  return {
    page,
    pageSize,
    list,
    total,
    loading,
    error,
    hasMore,
    load,
    loadMore,
    refresh,
    onPageChange,
    onSizeChange
  }
}
