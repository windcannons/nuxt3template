import { publicConfigSchema } from '~/shared/config-schema'

/**
 * 客户端同样校验一次，dev 模式下缺变量立即暴露
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const result = publicConfigSchema.safeParse(config.public)
  if (!result.success) {
    const message = result.error.issues.map((i) => i.message).join('; ')
    if (import.meta.dev) console.error('[runtimeConfig] 校验失败：', message)
    else console.warn('[runtimeConfig] 校验失败：', message)
  }
})
