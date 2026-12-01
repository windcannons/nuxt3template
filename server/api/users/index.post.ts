export default defineEventHandler(async (event) => {
  if (!isAuthenticated(event)) {
    return fail('未登录', 401)
  }

  const body = await readBody(event)
  if (!body?.nickname) {
    return fail('昵称不能为空')
  }

  return ok(createUserRecord(body))
})
