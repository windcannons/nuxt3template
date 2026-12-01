import { loginApi, logoutApi, meApi } from '~/api/modules/auth'
import type { LoginPayload } from '~/api/modules/auth'

/**
 * 登录态管理：token 存 Cookie（SSR 可读），用户资料存 Pinia
 */
export function useAuth() {
  const token = useCookie<string | null>('token', {
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7
  })
  const userStore = useUserStore()

  const isLoggedIn = computed(() => !!token.value)
  const user = computed(() => userStore.profile)
  const roles = computed(() => userStore.profile?.roles ?? [])

  const hasRole = (role: string | string[]) => {
    const need = Array.isArray(role) ? role : [role]
    return need.some((item) => roles.value.includes(item))
  }

  async function login(payload: LoginPayload) {
    const result = await loginApi(payload)
    token.value = result.token
    userStore.setProfile(result.user)
    return result
  }

  async function fetchUser() {
    if (!token.value) return null
    const profile = await meApi()
    userStore.setProfile(profile)
    return profile
  }

  async function logout(redirect = true) {
    try {
      await logoutApi()
    } catch {
      // 忽略登出接口异常，本地状态仍需清理
    }
    token.value = null
    userStore.reset()
    if (redirect) await navigateTo('/login')
  }

  return { token, user, roles, isLoggedIn, hasRole, login, fetchUser, logout }
}
