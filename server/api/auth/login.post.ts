export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const username = body?.username?.trim()
  const password = body?.password

  if (!username || !password) {
    return fail('用户名和密码不能为空')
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
