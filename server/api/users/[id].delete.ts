export default defineEventHandler((event) => {
  if (!isAuthenticated(event)) {
    return fail('未登录', 401)
  }

  const id = Number(getRouterParam(event, 'id'))
  if (!deleteUserRecord(id)) return fail('用户不存在', 404)

  return ok(true)
})
