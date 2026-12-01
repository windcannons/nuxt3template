export interface UseRequestOptions<T> {
  initialData?: T
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
}

/**
 * 通用异步请求包装：统一 loading / error / data
 */
export function useRequest<T, P extends any[] = any[]>(
  handler: (...args: P) => Promise<T>,
  options: UseRequestOptions<T> = {}
) {
  const data = ref(options.initialData) as Ref<T | undefined>
  const error = shallowRef<Error | null>(null)
  const loading = ref(false)
  let lastArgs: P | null = null

  async function run(...args: P): Promise<T | undefined> {
    lastArgs = args
    loading.value = true
    error.value = null
    try {
      const result = await handler(...args)
      data.value = result
      options.onSuccess?.(result)
      return result
    } catch (err) {
      const normalized = err instanceof Error ? err : new Error(String(err))
      error.value = normalized
      options.onError?.(normalized)
      return undefined
    } finally {
      loading.value = false
    }
  }

  function refresh() {
    if (!lastArgs) return Promise.resolve(undefined)
    return run(...lastArgs)
  }

  return { data, error, loading, run, refresh }
}
