import type { RouterConfig } from '@nuxt/schema'

// 注意：不要在这里覆盖 routes，否则基于 pages/ 的自动路由会全部失效
export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
}
