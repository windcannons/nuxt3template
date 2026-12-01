/**
 * 全局路由守卫
 * - 页面通过 definePageMeta({ requiresAuth: true }) 声明需要登录
 * - 已登录用户访问 /login 自动跳回首页
 */
export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie<string | null>('token')

  if (to.meta.requiresAuth && !token.value) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }

  if (to.path === '/login' && token.value) {
    return navigateTo('/')
  }
})
