import { defineStore } from 'pinia'

/**
 * 应用级 UI 状态（持久化示例）
 * 数据由 plugins/persist.client.ts 在客户端挂载后水合，避免 SSR 水合不一致
 */
export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const recentKeywords = ref<string[]>([])

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  const addKeyword = (keyword: string) => {
    const value = keyword.trim()
    if (!value) return
    recentKeywords.value = [value, ...recentKeywords.value.filter((item) => item !== value)].slice(
      0,
      8
    )
  }

  const clearKeywords = () => {
    recentKeywords.value = []
  }

  return { sidebarCollapsed, recentKeywords, toggleSidebar, addKeyword, clearKeywords }
})
