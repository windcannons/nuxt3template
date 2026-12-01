/**
 * SSR 安全的本地存储封装
 */
export const storage = {
  get<T = string>(key: string, fallback: T | null = null): T | null {
    if (import.meta.server) return fallback
    try {
      const raw = localStorage.getItem(key)
      if (raw === null) return fallback
      try {
        return JSON.parse(raw) as T
      } catch {
        return raw as unknown as T
      }
    } catch {
      return fallback
    }
  },

  set(key: string, value: unknown): void {
    if (import.meta.server) return
    try {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
    } catch {
      // 忽略隐私模式等存储异常
    }
  },

  remove(key: string): void {
    if (import.meta.server) return
    try {
      localStorage.removeItem(key)
    } catch {
      // 忽略存储异常
    }
  }
}
