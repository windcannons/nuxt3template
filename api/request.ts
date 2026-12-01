export interface ApiResponse<T> {
  code: number
  message?: string
  data: T
}

export class ApiError extends Error {
  code: number

  constructor(message: string, code = -1) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}

export type Query = Record<string, any>

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  query?: Query
  body?: any
  headers?: Record<string, string>
  timeout?: number
  /** 是否对相同请求去重，默认 GET 开启 */
  dedupe?: boolean
}

const pending = new Map<string, Promise<any>>()

/**
 * 统一请求方法
 * - 自动拼接 runtimeConfig.public.apiBase
 * - 服务端透传 cookie，客户端注入 Bearer token
 * - 统一解包 { code, message, data }
 * - 401 自动清除登录态并跳转登录页
 */
export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const config = useRuntimeConfig()
  const { method = 'GET', query, body, headers: customHeaders, timeout = 15000, dedupe } = options

  const headers: Record<string, string> = { ...(customHeaders || {}) }

  if (import.meta.server) {
    const cookie = useRequestHeaders(['cookie']).cookie
    if (cookie) headers.cookie = cookie
  } else {
    const token = useCookie<string | null>('token')
    if (token.value) headers.Authorization = `Bearer ${token.value}`
  }

  const key = `${method}:${url}:${query ? JSON.stringify(query) : ''}`
  const shouldDedupe = dedupe ?? method === 'GET'

  if (shouldDedupe && pending.has(key)) {
    return pending.get(key) as Promise<T>
  }

  const task = $fetch<ApiResponse<T> | T>(url, {
    baseURL: config.public.apiBase || undefined,
    method,
    query,
    body,
    headers,
    timeout
  })
    .then((res) => {
      if (res && typeof res === 'object' && 'code' in (res as object)) {
        const payload = res as ApiResponse<T>
        if (payload.code === 200) return payload.data
        throw new ApiError(payload.message || '请求失败', payload.code)
      }
      return res as T
    })
    .catch(async (error: any) => {
      if (error instanceof ApiError) {
        if (error.code === 401) {
          const token = useCookie<string | null>('token')
          token.value = null
          if (import.meta.client) await navigateTo('/login')
        }
        throw error
      }
      throw new ApiError(error?.data?.message || error?.message || '网络异常', error?.statusCode || -1)
    })
    .finally(() => {
      if (shouldDedupe) pending.delete(key)
    })

  if (shouldDedupe) pending.set(key, task)

  return task
}

export const http = {
  get: <T>(url: string, query?: Query, options: Omit<RequestOptions, 'method' | 'query' | 'body'> = {}) =>
    request<T>(url, { ...options, method: 'GET', query }),
  post: <T>(url: string, body?: any, options: Omit<RequestOptions, 'method' | 'body'> = {}) =>
    request<T>(url, { ...options, method: 'POST', body }),
  put: <T>(url: string, body?: any, options: Omit<RequestOptions, 'method' | 'body'> = {}) =>
    request<T>(url, { ...options, method: 'PUT', body }),
  delete: <T>(url: string, query?: Query, options: Omit<RequestOptions, 'method' | 'query'> = {}) =>
    request<T>(url, { ...options, method: 'DELETE', query })
}
