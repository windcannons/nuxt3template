import { loginSchema, readValidatedBody } from '~/shared/schema'
import { isAuthenticated } from '~/server/utils/auth'
import { ok, fail } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  const { username, password } = await readValidatedBody(event, loginSchema)

  if (isAuthenticated(event)) {
    return fail('已登录', 400)
  }

  // 演示账号
  if (username !== 'admin' || password !== '123456') {
    return fail('账号或密码错误', 401)
  }

  const token = `mock-token-${Date.now()}`
  setCookie(event, 'token', token, {
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax'
  })

  return ok({
    token,
    user: {
      id: 1,
      username: 'admin',
      nickname: '管理员',
      avatar: '',
      roles: ['admin'],
      email: 'admin@example.com'
    }
  })
})
