import { fetchSession } from '~/api/modules/auth'

/**
 * 全局路由守卫
 * - 页面通过 definePageMeta({ requiresAuth: true }) 声明需要登录
 * - 同一 token 只向本地 Nitro 校验一次会话，避免每次路由跳转都请求
 * - 会话接口 401 时清理登录态；其他异常（500、网络抖动）降级放行，不中断导航
 * - 已登录用户访问 /login 自动跳回首页
 */
export default defineNuxtRouteMiddleware(async (to) => {
  const token = useCookie<string | null>('token')
  const requiresAuth = Boolean(to.meta.requiresAuth)
  const isLoginPage = to.path === '/login'

  if (!requiresAuth && !isLoginPage) return

  if (!token.value) {
    return requiresAuth
      ? navigateTo({ path: '/login', query: { redirect: to.fullPath } })
      : undefined
  }

  const userStore = useUserStore()
  // 缓存在 useState 中：SSR 首屏校验一次后，客户端切换路由不再重复请求
  const verifiedToken = useState<string | null>('auth-verified-token', () => null)

  if (verifiedToken.value !== token.value || !userStore.profile) {
    try {
      const session = await fetchSession()

      if (session.ok && session.profile) {
        userStore.setProfile(session.profile)
        verifiedToken.value = token.value
      } else if (session.code === 401) {
        // 会话无效：清理登录态并回到登录页
        token.value = null
        verifiedToken.value = null
        userStore.reset()

        return requiresAuth
          ? navigateTo({ path: '/login', query: { redirect: to.fullPath } })
          : undefined
      }
      // 其他业务码视为会话服务异常，降级放行
    } catch {
      // 会话接口不可用（网络异常 / 500）：不阻塞站内导航
      return
    }
  }

  if (isLoginPage) return navigateTo('/')
})
