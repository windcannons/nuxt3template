import { z } from 'zod'

/**
 * 运行时公开配置校验：缺失关键变量直接阻止启动
 */
export const publicConfigSchema = z.object({
  appName: z.string().min(1, 'NUXT_PUBLIC_APP_NAME 不能为空'),
  apiBase: z.string().optional().default(''),
  apiSuccessCode: z.number().optional().default(200),
  apiCodeField: z.string().optional().default('code'),
  apiMessageField: z.string().optional().default('message'),
  apiDataField: z.string().optional().default('data'),
  siteUrl: z
    .string()
    .optional()
    .refine(
      (v) => !v || v.startsWith('http://') || v.startsWith('https://'),
      'NUXT_PUBLIC_SITE_URL 必须是 http(s) 开头的完整地址'
    )
    .default(''),
  ogImage: z.string().optional().default('/og-image.png')
})
export type PublicConfig = z.infer<typeof publicConfigSchema>
