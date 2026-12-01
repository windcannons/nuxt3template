/**
 * 轻量 Pinia 持久化：仅持久化 app store
 * 在 app:mounted 后水合，避免 SSR 首屏与服务端渲染结果不一致
 */
const STORAGE_KEY = 'nuxt3-template:app'

export default defineNuxtPlugin((nuxtApp) => {
  const appStore = useAppStore()

  nuxtApp.hook('app:mounted', () => {
    const saved = storage.get<Record<string, unknown>>(STORAGE_KEY)
    if (saved) appStore.$patch(saved)

    appStore.$subscribe(
      (_mutation, state) => {
        storage.set(STORAGE_KEY, state)
      },
      { detached: true }
    )
  })
})
