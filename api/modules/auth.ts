import { http } from '~/api/request'
import type { RequestOptions } from '~/api/request'

export interface UserProfile {
  id: number
  username: string
  nickname: string
  avatar?: string
  roles: string[]
  email?: string
}

export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  user: UserProfile
}

export const loginApi = (payload: LoginPayload) =>
  http.post<LoginResult>('/api/auth/login', payload)

type MeApiOptions = Omit<RequestOptions, 'method' | 'query' | 'body'>

export const meApi = (options: MeApiOptions = {}) =>
  http.get<UserProfile>('/api/auth/me', undefined, options)

interface SessionResponse {
  code?: number
  message?: string
  data?: UserProfile | null
}

export interface SessionResult {
  /** 会话是否有效 */
  ok: boolean
  /** 本地接口返回的业务码 */
  code?: number
  profile: UserProfile | null
}

/**
 * 校验本地 Nitro 会话
 *
 * 使用同源 $fetch，不经过 NUXT_PUBLIC_API_BASE：
 * 即使把业务接口指向真实后端，守卫也不会请求到后端导致 404。
 * 本地接口未登录时返回 { code: 401 }（HTTP 200），因此按业务码判断。
 */
export async function fetchSession(): Promise<SessionResult> {
  const headers: Record<string, string> = {}

  if (import.meta.server) {
    const cookie = useRequestHeaders(['cookie']).cookie
    if (cookie) headers.cookie = cookie
  }

  const res = await $fetch<SessionResponse>('/api/auth/me', { headers })

  if (res?.code === 200 && res.data) {
    return { ok: true, code: res.code, profile: res.data }
  }

  return { ok: false, code: res?.code, profile: null }
}

export const logoutApi = () => http.post<boolean>('/api/auth/logout')
