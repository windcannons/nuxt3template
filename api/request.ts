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

export type Query = Record<string, unknown>

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  query?: Query
  body?: unknown
  headers?: Record<string, string>
  timeout?: number
  /** 是否对相同请求去重，默认 GET 开启 */
  dedupe?: boolean
  /** 是否静默请求（不弹出全局错误提示），默认 false */
  silent?: boolean
  /** 响应类型，文件下载使用 'blob' */
  responseType?: 'json' | 'text' | 'blob' | 'arrayBuffer'
}

const pending = new Map<string, Promise<unknown>>()

/**
 * 客户端统一错误提示；服务端、静默请求与 401 不提示（401 走跳转）
 */
async function notifyError(error: ApiError, silent?: boolean) {
  if (!import.meta.client || silent || error.code === 401) return
  const { default: message } = await import('ant-design-vue/es/message')
  message.error(error.message || '请求失败')
}

/**
 * 统一请求方法
 * - 自动拼接 runtimeConfig.public.apiBase
 * - 服务端透传 cookie，客户端注入 Bearer token
 * - 统一解包 { code, message, data }
 * - 客户端统一错误提示（可用 silent 关闭）
 * - 401 自动清除登录态并跳转登录页
 */
export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const config = useRuntimeConfig()
  const {
    method = 'GET',
    query,
    body,
    headers: customHeaders,
    timeout = 15000,
    dedupe,
    silent,
    responseType
  } = options

  // 成功码与包装字段均可通过 .env 覆盖，默认 { code, message, data }
  const successCode = config.public.apiSuccessCode ?? 200
  const codeField = config.public.apiCodeField || 'code'
  const messageField = config.public.apiMessageField || 'message'
  const dataField = config.public.apiDataField || 'data'

  const headers: Record<string, string> = { ...(customHeaders || {}) }

  if (import.meta.server) {
    const cookie = useRequestHeaders(['cookie']).cookie
    if (cookie) headers.cookie = cookie
  } else {
    const token = useCookie<string | null>('token')
    if (token.value) headers.Authorization = `Bearer ${token.value}`
  }

  const key = `${method}:${url}:${query ? JSON.stringify(query) : ''}`
  // 服务端模块作用域是进程单例，去重 key 不含用户身份，并发相同请求会跨用户串数据，故 SSR 下关闭去重
  const shouldDedupe = !import.meta.server && (dedupe ?? method === 'GET')

  if (shouldDedupe && pending.has(key)) {
    return pending.get(key) as Promise<T>
  }

  const task = $fetch<ApiResponse<T> | T>(url, {
    baseURL: config.public.apiBase || undefined,
    method,
    query,
    body,
    headers,
    timeout,
    responseType
  })
    .then((res) => {
      if (res && typeof res === 'object' && codeField in (res as object)) {
        const payload = res as unknown as Record<string, unknown>
        const code = payload[codeField] as number
        if (code === successCode) return payload[dataField] as T
        throw new ApiError((payload[messageField] as string) || '请求失败', code)
      }
      return res as T
    })
    .catch(async (error: unknown) => {
      let apiError: ApiError
      if (error instanceof ApiError) {
        apiError = error
        if (error.code === 401) {
          const token = useCookie<string | null>('token')
          token.value = null
          if (import.meta.client) await navigateTo('/login')
        }
      } else if (error instanceof Error) {
        const anyErr = error as Error & { data?: { message?: string }; statusCode?: number }
        apiError = new ApiError(
          anyErr.data?.message || anyErr.message || '网络异常',
          anyErr.statusCode || -1
        )
      } else {
        apiError = new ApiError('网络异常', -1)
      }
      await notifyError(apiError, silent)
      throw apiError
    })
    .finally(() => {
      if (shouldDedupe) pending.delete(key)
    })

  if (shouldDedupe) {
    pending.set(key, task)
    // 安全兜底：60s 后强制清理，避免请求永不 resolve 导致 pending 泄漏
    const timer = setTimeout(() => pending.delete(key), 60_000)
    task.finally(() => clearTimeout(timer))
  }

  return task
}

export const http = {
  get: <T, Q extends Query = Query>(
    url: string,
    query?: Q,
    options: Omit<RequestOptions, 'method' | 'query' | 'body'> = {}
  ): Promise<T> => request<T>(url, { ...options, method: 'GET', query }),

  post: <T, B = unknown>(
    url: string,
    body?: B,
    options: Omit<RequestOptions, 'method' | 'query' | 'body'> = {}
  ): Promise<T> => request<T>(url, { ...options, method: 'POST', body }),

  put: <T, B = unknown>(
    url: string,
    body?: B,
    options: Omit<RequestOptions, 'method' | 'query' | 'body'> = {}
  ): Promise<T> => request<T>(url, { ...options, method: 'PUT', body }),

  delete: <T, Q extends Query = Query>(
    url: string,
    query?: Q,
    options: Omit<RequestOptions, 'method' | 'query' | 'body'> = {}
  ): Promise<T> => request<T>(url, { ...options, method: 'DELETE', query }),

  patch: <T, B = unknown>(
    url: string,
    body?: B,
    options: Omit<RequestOptions, 'method' | 'query' | 'body'> = {}
  ): Promise<T> => request<T>(url, { ...options, method: 'PATCH', body })
}
