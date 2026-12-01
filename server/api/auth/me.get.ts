export default defineEventHandler((event) => {
  if (!isAuthenticated(event)) {
    return fail('未登录', 401)
  }

  return ok({
    id: 1,
    username: 'admin',
    nickname: '管理员',
    avatar: '',
    roles: ['admin'],
    email: 'admin@example.com'
  })
})
