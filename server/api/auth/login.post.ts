import { loginSchema, readValidatedBody } from '~/shared/schema'
import { createSessionToken, isAuthenticated } from '~/server/utils/auth'
import { ok, fail } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  const { username, password } = await readValidatedBody(event, loginSchema)

  if (isAuthenticated(event)) {
    return fail('已登录', 400)
  }

  // 演示账号：开发环境未配置时回退为 admin / 123456，生产环境必须显式配置
  const config = useRuntimeConfig(event)
  const demoUser = config.mockAuthUser || (import.meta.dev ? 'admin' : '')
  const demoPassword = config.mockAuthPassword || (import.meta.dev ? '123456' : '')

  if (!demoUser || !demoPassword) {
    console.error(
      '[auth] 未配置演示账号：请设置 NUXT_MOCK_AUTH_USER / NUXT_MOCK_AUTH_PASSWORD，或替换为真实认证逻辑'
    )
    return fail('演示登录未配置，请联系管理员', 501)
  }

  if (username !== demoUser || password !== demoPassword) {
    return fail('账号或密码错误', 401)
  }

  let token: string
  try {
    token = createSessionToken(event)
  } catch (error) {
    console.error('[auth] 创建会话失败：', (error as Error).message)
    return fail('会话密钥未配置，请联系管理员', 501)
  }

  setCookie(event, 'token', token, {
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax',
    secure: getRequestURL(event).protocol === 'https:'
  })

  return ok({
    token,
    user: {
      id: 1,
      username: demoUser,
      nickname: '管理员',
      avatar: '',
      roles: ['admin'],
      email: 'admin@example.com'
    }
  })
})
