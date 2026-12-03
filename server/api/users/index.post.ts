import { createUserSchema, readValidatedBody } from '~/shared/schema'
import { isAuthenticated } from '~/server/utils/auth'
import { createUserRecord } from '~/server/utils/users'
import { ok, fail } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  if (!isAuthenticated(event)) return fail('未登录', 401)

  const body = await readValidatedBody(event, createUserSchema)
  return ok(createUserRecord(body))
})
