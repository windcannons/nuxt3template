import type { H3Event } from 'h3'
import { getQuery, getRouterParam, readBody, createError } from 'h3'
import { z } from 'zod'

/**
 * 共享 Zod Schema：客户端类型推断 + 服务端入参校验
 * Nuxt 3 的 shared/ 目录会自动挂载别名，客户端与 Nitro 均可直接引用。
 */

// ---------- 业务 Schema ----------

export const userQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().default(10),
  keyword: z.string().optional(),
  status: z.enum(['active', 'disabled']).optional()
})
export type UserQuery = z.infer<typeof userQuerySchema>

export const createUserSchema = z.object({
  username: z.string().min(2, '用户名至少 2 位').max(20),
  nickname: z.string().min(1, '昵称不能为空').max(20),
  email: z.string().email('邮箱格式不正确'),
  phone: z.string().regex(/^1[3-9]\d{9}$/, '手机号格式不正确'),
  role: z.enum(['admin', 'editor', 'viewer']),
  status: z.enum(['active', 'disabled']).default('active')
})
export type CreateUserPayload = z.infer<typeof createUserSchema>
export type RoleValue = CreateUserPayload['role']
export type StatusValue = CreateUserPayload['status']

export const updateUserSchema = createUserSchema.partial()
export type UpdateUserPayload = z.infer<typeof updateUserSchema>

export const loginSchema = z.object({
  username: z.string().min(1, '用户名不能为空').max(20),
  password: z.string().min(6, '密码至少 6 位').max(32)
})
export type LoginPayload = z.infer<typeof loginSchema>

// ---------- 服务端校验辅助 ----------

export async function readValidatedBody<T extends z.ZodTypeAny>(
  event: H3Event,
  schema: T
): Promise<z.infer<T>> {
  const body = await readBody(event)
  const result = schema.safeParse(body ?? {})
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `${i.path.join('.') || i.code}: ${i.message}`)
      .join('; ')
    throw createError({ statusCode: 400, statusMessage: `参数校验失败：${issues}` })
  }
  return result.data
}

export function getValidatedQuery<T extends z.ZodTypeAny>(event: H3Event, schema: T): z.infer<T> {
  const raw = getQuery(event)
  const result = schema.safeParse(raw ?? {})
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `${i.path.join('.') || i.code}: ${i.message}`)
      .join('; ')
    throw createError({ statusCode: 400, statusMessage: `参数校验失败：${issues}` })
  }
  return result.data
}

export function getValidatedParam<T extends z.ZodTypeAny>(
  event: H3Event,
  name: string,
  schema: T
): z.infer<T> {
  const raw = getRouterParam(event, name)
  const result = schema.safeParse(raw)
  if (!result.success) throw createError({ statusCode: 400, statusMessage: `参数 ${name} 非法` })
  return result.data
}
