import { publicConfigSchema } from '~/shared/config-schema'

/**
 * Nitro 启动时校验 runtimeConfig.public
 * 服务端最先执行，缺失关键变量直接阻止进程启动
 */
export default defineNitroPlugin((nitroApp) => {
  const config = useRuntimeConfig()
  const result = publicConfigSchema.safeParse(config.public)
  if (!result.success) {
    const issues = result.error.issues.map((i) => i.message).join('; ')
    console.error(`[runtimeConfig] 校验失败：${issues}`)
    throw new Error(`[runtimeConfig] 校验失败：${issues}`)
  }
})
