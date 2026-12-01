export default defineEventHandler(async (event) => {
  if (!isAuthenticated(event)) {
    return fail('未登录', 401)
  }

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody(event)
  const record = updateUserRecord(id, body || {})
  if (!record) return fail('用户不存在', 404)

  return ok(record)
})
